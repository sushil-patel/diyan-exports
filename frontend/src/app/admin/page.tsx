import AdminEnquiriesClient from "@/components/AdminEnquiriesClient";

export const metadata = {
  title: "Admin | Diyan Exports",
  description: "Administrator portal for reviewing and exporting customer enquiries.",
};

export default function AdminPage() {
  return (
    <div className="bg-background min-h-screen">
      <AdminEnquiriesClient />
    </div>
  );
}
