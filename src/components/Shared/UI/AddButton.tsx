"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

const AddButton = ({ url, text }: { url: string; text?: string }) => {
  return (
    <Button
      asChild
      className="bg-primary font-bold cursor-pointer"
    >
      <Link href={url}>{text || "Add Product"}</Link>
    </Button>
  );
};

export default AddButton;