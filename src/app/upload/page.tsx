import AppLayout from "@/components/dashboard-layout";
import { PageHeader } from "@/components/page-header";
import UploadForm from "./upload-form";

export default function UploadPage() {
  return (
    <AppLayout>
      <PageHeader 
        title="Upload Evidence"
        description="Drag and drop a file or click to select, then fill in the details to register it on the blockchain."
      />
      <UploadForm />
    </AppLayout>
  );
}
