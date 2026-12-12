"use client";

import { getAllMedia } from "@/actions/media.action";
import { TMediaItem, uploadMediaFiles } from "@/lib/upload-media";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Check, ImageOff, Loader2, Plus, Upload, X } from "lucide-react";
import {
  ReactNode,
  useCallback,
  useRef,
  useState,
} from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import { toast } from "sonner";

type MediaItem = TMediaItem;

interface AppMediaPickerProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  errors?: FieldErrors<T>;
  label?: string;
  containerClass?: string;
  labelClass?: string;
  addButtonText?: string;
  maxImages?: number;
  /** When true the field stores a single URL string instead of an array. */
  single?: boolean;
  /** Extra classes for the "add image" tile (e.g. to widen or recolor it). */
  tileClass?: string;
  /** Custom content for the "add image" tile; replaces the default plus icon + text. */
  tileContent?: ReactNode;
}

const AppMediaPicker = <T extends FieldValues>({
  name,
  control,
  errors,
  label,
  containerClass,
  labelClass,
  addButtonText = "Add Image",
  maxImages = 10,
  single = false,
  tileClass,
  tileContent,
}: AppMediaPickerProps<T>) => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"library" | "upload">("library");
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [pending, setPending] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await getAllMedia();
      if (res.error) {
        setFetchError(res.error.message);
        setMedia([]);
      } else {
        setMedia(res.data?.data ?? []);
      }
    } catch {
      setFetchError("Failed to load media");
      setMedia([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Opening starts from a clean selection and reloads the library.
  const openPicker = () => {
    setPending([]);
    setTab("library");
    setSearch("");
    setOpen(true);
    fetchMedia();
  };

  const filteredMedia = search
    ? media.filter((m) =>
        (m.alt ?? "").toLowerCase().includes(search.toLowerCase())
      )
    : media;

  const fieldError = errors?.[name];
  const errorMessage =
    typeof fieldError?.message === "string"
      ? fieldError.message
      : (fieldError as { root?: { message?: string } } | undefined)?.root
          ?.message;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange } }) => {
        const effectiveMax = single ? 1 : maxImages;
        const selectedUrls = single
          ? typeof value === "string" && value.length > 0
            ? [value as string]
            : []
          : ((value as string[] | undefined) ?? []).filter(
              (v) => typeof v === "string" && v.length > 0
            );
        const remainingSlots = Math.max(0, effectiveMax - selectedUrls.length);

        const commit = (urls: string[]) =>
          onChange(single ? urls[0] ?? "" : urls);

        const togglePending = (url: string) => {
          if (selectedUrls.includes(url)) return;
          setPending((prev) => {
            if (prev.includes(url)) return prev.filter((u) => u !== url);
            if (single) return [url];
            if (prev.length >= remainingSlots) {
              toast.error(`You can add up to ${effectiveMax} images.`);
              return prev;
            }
            return [...prev, url];
          });
        };

        const addSelected = () => {
          if (pending.length === 0) {
            setOpen(false);
            return;
          }
          const merged = [...selectedUrls, ...pending].slice(0, effectiveMax);
          commit(merged);
          setOpen(false);
        };

        const removeAt = (index: number) => {
          const next = selectedUrls.filter((_, i) => i !== index);
          commit(next);
        };

        const handleUpload = async (files: FileList | null) => {
          if (!files || files.length === 0) return;
          setUploading(true);
          const toastId = toast.loading("Uploading...");
          try {
            const res = await uploadMediaFiles(files);
            if (res.error) {
              toast.error(res.error.message, { id: toastId });
            } else {
              toast.success("Uploaded", { id: toastId });
            }
            // Partial failures still return the files that did upload.
            if (!res.data) return;

            const uploadedUrls = res.data.map((m) => m.url);

            await fetchMedia();
            setTab("library");

            if (uploadedUrls.length > 0) {
              setPending((prev) => {
                const fresh = uploadedUrls.filter(
                  (u) => !prev.includes(u) && !selectedUrls.includes(u)
                );
                return [...prev, ...fresh].slice(0, remainingSlots);
              });
            }
          } catch {
            toast.error("Upload failed", { id: toastId });
          } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
          }
        };

        return (
          <div className={containerClass}>
            {label && <Label className={cn("mb-2", labelClass)}>{label}</Label>}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {selectedUrls.map((url, index) => (
                <div
                  key={`${url}-${index}`}
                  className="relative group rounded-md overflow-hidden border border-border bg-card"
                >
                  <img
                    src={url}
                    alt={`Selected ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeAt(index)}
                    className="absolute top-1 right-1 bg-destructive text-white rounded-full p-1 hover:bg-destructive cursor-pointer shadow"
                    aria-label="Remove image"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {selectedUrls.length < effectiveMax && (
                <button
                  type="button"
                  onClick={openPicker}
                  className={cn(
                    "flex flex-col items-center justify-center h-24 border-2 border-dashed border-input rounded-md hover:border-ring hover:bg-muted/50 transition cursor-pointer text-muted-foreground",
                    tileClass,
                  )}
                >
                  {tileContent ?? (
                    <>
                      <Plus className="h-5 w-5" />
                      <span className="text-xs font-medium mt-1">
                        {addButtonText}
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>

            {errorMessage && (
              <p className="text-destructive text-sm mt-1">{errorMessage}</p>
            )}

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogContent className="sm:max-w-3xl max-h-[85vh] flex flex-col bg-card">
                <DialogHeader>
                  <DialogTitle>Select images</DialogTitle>
                </DialogHeader>

                <div className="flex gap-1 border-b border-border">
                  <button
                    type="button"
                    onClick={() => setTab("library")}
                    className={cn(
                      "px-4 py-2 text-sm font-medium border-b-2 -mb-px transition cursor-pointer",
                      tab === "library"
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Library
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("upload")}
                    className={cn(
                      "px-4 py-2 text-sm font-medium border-b-2 -mb-px transition cursor-pointer",
                      tab === "upload"
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Upload
                  </button>
                </div>

                {tab === "library" && (
                  <>
                    <Input
                      placeholder="Search by alt text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-card border-input"
                    />
                    <div className="flex-1 overflow-y-auto pr-1 min-h-[200px]">
                      {loading ? (
                        <div className="flex items-center justify-center py-12">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : fetchError ? (
                        <p className="text-center text-destructive py-12">
                          {fetchError}
                        </p>
                      ) : filteredMedia.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                          <ImageOff className="h-10 w-10 mb-2" />
                          <p className="text-sm">No media found</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                          {filteredMedia.map((item) => {
                            const isAlreadyAdded = selectedUrls.includes(
                              item.url
                            );
                            const isPending = pending.includes(item.url);
                            const active = isAlreadyAdded || isPending;
                            return (
                              <button
                                type="button"
                                key={item.id}
                                disabled={isAlreadyAdded}
                                onClick={() => togglePending(item.url)}
                                className={cn(
                                  "relative rounded-md overflow-hidden border-2 transition",
                                  active
                                    ? "border-primary"
                                    : "border-transparent hover:border-input",
                                  isAlreadyAdded
                                    ? "opacity-50 cursor-not-allowed"
                                    : "cursor-pointer"
                                )}
                              >
                                <img
                                  src={item.url}
                                  alt={item.alt ?? "Media"}
                                  className="w-full h-28 object-cover"
                                />
                                {active && (
                                  <span className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-1">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                                {isAlreadyAdded && (
                                  <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[10px] px-1 py-0.5 rounded text-center">
                                    Added
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {tab === "upload" && (
                  <div className="flex-1 overflow-y-auto min-h-[200px]">
                    <div className="border-2 border-dashed border-input rounded-lg p-8 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        ref={fileInputRef}
                        onChange={(e) => handleUpload(e.target.files)}
                        className="hidden"
                        id={`${String(name)}-media-upload`}
                        disabled={uploading}
                      />
                      <label
                        htmlFor={`${String(name)}-media-upload`}
                        className={cn(
                          "flex flex-col items-center justify-center gap-2",
                          uploading
                            ? "opacity-60 cursor-not-allowed"
                            : "cursor-pointer"
                        )}
                      >
                        {uploading ? (
                          <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                        ) : (
                          <Upload className="h-10 w-10 text-muted-foreground" />
                        )}
                        <span className="font-medium">
                          {uploading
                            ? "Uploading..."
                            : "Click to upload images"}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          PNG, JPG, WebP, GIF up to 5MB each
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                <DialogFooter className="border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={addSelected}
                    disabled={pending.length === 0}
                    className="bg-primary"
                  >
                    Add Selected
                    {pending.length > 0 ? ` (${pending.length})` : ""}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        );
      }}
    />
  );
};

export default AppMediaPicker;