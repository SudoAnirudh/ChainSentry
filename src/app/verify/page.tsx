import AppLayout from "@/components/dashboard-layout";
import { PageHeader } from "@/componentspure/page-header";
import VerifyForm from "./verify-form";

export default function VerifyPage() {
  return (
    <AppLayout>
      <PageHeader 
        title="Verify Evidence"
        description="Upload a file to check its authenticity against the blockchain record."
      />
      <VerifyForm />
    </AppLayout>
  );
}
