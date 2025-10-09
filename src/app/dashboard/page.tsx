import AppLayout from "@/components/dashboard-layout";
import DashboardClient from "./client";

export default function DashboardPage() {
  return (
    <AppLayout>
      <DashboardClient />
    </AppLayout>
  );
}
