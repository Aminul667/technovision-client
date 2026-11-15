export const dynamic = "force-dynamic";

import MediaGallery from "@/components/Pages/Dashboard/Admin/Media/MediaGallery";
import UploadMediaForm from "@/components/Pages/Dashboard/Admin/Media/UploadMediaForm";
import { mediaService } from "@/services/media.service";

const AdminMediaPage = async () => {
  const { data, error } = await mediaService.getAllMedia();

  if (error) {
    return <p className="text-destructive mt-20 text-center">{error.message}</p>;
  }

  const media = data?.data ?? [];

  return (
    <>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">All Media</h1>
          </div>
          <p className="text-muted-foreground">Manage your media files</p>
        </div>
      </div>
      <div >
        {/* Upload Section */}
        <UploadMediaForm />

        {/* Gallery Section */}
        <div className="p-4 md:mt-10">
          <MediaGallery media={media} />
        </div>
      </div>
    </>
  );
};

export default AdminMediaPage;
