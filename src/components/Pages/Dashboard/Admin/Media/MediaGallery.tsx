"use client";

import { deleteMedia } from "@/actions/media.action";
import type { TMediaItem } from "@/lib/upload-media";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Trash2, ImageOff, Copy, Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

type MediaItem = TMediaItem;

const MediaGallery = ({ media }: { media: MediaItem[] }) => {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const handleDelete = async (mediaId: string) => {
    setDeletingId(mediaId);
    const res = await deleteMedia(mediaId);
    if (res.error) {
      setDeletingId(null);
    } else {
      startTransition(() => router.refresh());
    }
    return res;
  };

  const handleCopy = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("URL copied to clipboard!");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy URL");
    }
  };

  if (media.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <ImageOff className="h-12 w-12 text-muted-foreground mb-3" />
        <p className="text-muted-foreground text-lg font-medium">No media found</p>
        <p className="text-muted-foreground text-sm">
          Upload some images to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-4">
      {media.map((item) => (
        <div
          key={item.id}
          className="relative group rounded-lg overflow-hidden border border-border bg-card shadow-sm"
        >
          <img
            src={item.url}
            alt={item.alt ?? "Media image"}
            className="w-full h-40 object-cover"
          />
          {deletingId === item.id && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
          {item.alt && (
            <span className="absolute bottom-2 left-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded truncate">
              {item.alt}
            </span>
          )}
          <div className="absolute top-2 left-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 bg-card hover:bg-muted text-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={() => handleCopy(item.url, item.id)}
            >
              {copiedId === item.id ? (
                <Check className="h-4 w-4 text-success" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          <div className="absolute top-2 right-2">
            <ConfirmDialog
              trigger={
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 bg-destructive hover:bg-destructive/90 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              }
              title="Delete media"
              description="Are you sure you want to delete this image? This action cannot be undone."
              confirmLabel="Delete"
              onConfirm={() => handleDelete(item.id)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MediaGallery;