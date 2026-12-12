"use client";

import { closeUrlModal } from "@/lib/urlModal";
import { useRouter, useSearchParams } from "next/navigation";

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
 *
 * After a successful save call `closeAndRefresh()`, not `close()` followed by
 * `router.refresh()`: closing goes through the History API, and a refresh
 * issued in the same tick is dropped by the Next.js router (the list keeps
 * showing the old data until a manual reload). closeAndRefresh() issues the
 * refresh on the next tick, after the router has processed the URL change.
 */
const useUrlFormModal = <T extends { id: string }>(
  items: T[],
  controlled?: TControlledModal,
) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const withRefresh = (close: () => void) => () => {
    close();
    setTimeout(() => router.refresh(), 0);
  };

  if (controlled) {
    const close = () => controlled.onOpenChange(false);
    return {
      open: controlled.open,
      editing: undefined as T | undefined,
      close,
      closeAndRefresh: withRefresh(close),
    };
  }

  const isCreate = searchParams.get("create") === "1";
  const editId = searchParams.get("edit");
  const editing = editId ? items.find((item) => item.id === editId) : undefined;

  const close = () => closeUrlModal(["create", "edit"]);

  return {
    open: isCreate || !!editing,
    editing,
    close,
    closeAndRefresh: withRefresh(close),
  };
};

export default useUrlFormModal;
