"use client";

import { Button } from "@/components/ui/button";
import { openUrlModal } from "@/lib/urlModal";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Header button that opens a URL-driven modal instantly (no server round
 * trip), e.g. <OpenModalButton params={{ create: "1" }}>Create Offer</…>.
 */
const OpenModalButton = ({
  params,
  children,
}: {
  params: Record<string, string>;
  children: ReactNode;
}) => (
  <Button
    type="button"
    onClick={() => openUrlModal(params)}
    className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
  >
    <Plus className="mr-1 size-4" />
    {children}
  </Button>
);

export default OpenModalButton;
