import AdminEnquiriesClient from "@/components/AdminEnquiriesClient";

export const metadata = {
  title: "Admin Enquiries | Diyan Exports",
  description: "Administrator portal for reviewing and exporting customer enquiries.",
};

export default function AdminEnquiriesPage() {
  return (
    <div className="bg-background min-h-screen">
      <AdminEnquiriesClient />
    </div>
  );
}
