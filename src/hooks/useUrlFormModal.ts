"use client";

import { closeUrlModal } from "@/lib/urlModal";
import { useSearchParams } from "next/navigation";

export type TControlledModal = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * State for a create/edit modal.
 *
 * URL mode (list pages):
 *   ?create=1   → create mode
 *   ?edit=<id>  → edit mode for the item with that id in `items`
 *   Opened with openUrlModal(); closed via the History API — no server
 *   round trip either way.
 *
 * Controlled mode (e.g. the header "Actions" menu): pass `controlled`; the
 * modal is always in create mode and ignores the URL, so it can't clash with
 * another modal on the current page that also listens for ?create=1.
 */
const useUrlFormModal = <T extends { id: string }>(
  items: T[],
  controlled?: TControlledModal,
) => {
  const searchParams = useSearchParams();

  if (controlled) {
    return {
      open: controlled.open,
      editing: undefined as T | undefined,
      close: () => controlled.onOpenChange(false),
    };
  }

  const isCreate = searchParams.get("create") === "1";
  const editId = searchParams.get("edit");
  const editing = editId ? items.find((item) => item.id === editId) : undefined;

  return {
    open: isCreate || !!editing,
    editing,
    close: () => closeUrlModal(["create", "edit"]),
  };
};

export default useUrlFormModal;
