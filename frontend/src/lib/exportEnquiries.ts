import * as XLSX from "xlsx";

export interface AdminEnquiry {
  id: number;
  name: string;
  email: string;
  tel: string | null;
  address: string | null;
  message: string;
  createdAt: string | null;
}

export function formatEnquiryDate(value: string | null): string {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getExportTimestamp(): string {
  return new Date().toISOString().slice(0, 10);
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value == null ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportEnquiriesToCsv(enquiries: AdminEnquiry[]): void {
  const headers = [
    "ID",
    "Submitted At",
    "Name",
    "Email",
    "Telephone",
    "Address",
    "Message",
  ];

  const rows = enquiries.map((item) => [
    escapeCsvCell(item.id),
    escapeCsvCell(item.createdAt ? formatEnquiryDate(item.createdAt) : ""),
    escapeCsvCell(item.name),
    escapeCsvCell(item.email),
    escapeCsvCell(item.tel ?? ""),
    escapeCsvCell(item.address ?? ""),
    escapeCsvCell(item.message),
  ]);

  const csvContent =
    "\uFEFF" +
    [headers.map(escapeCsvCell).join(","), ...rows.map((r) => r.join(","))].join(
      "\r\n"
    );

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `diyan-exports-enquiries-${getExportTimestamp()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportEnquiriesToXlsx(enquiries: AdminEnquiry[]): void {
  const rows = enquiries.map((item) => ({
    ID: item.id,
    "Submitted At": item.createdAt ? formatEnquiryDate(item.createdAt) : "",
    Name: item.name,
    Email: item.email,
    Telephone: item.tel ?? "",
    Address: item.address ?? "",
    Message: item.message,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = [
    { wch: 8 },
    { wch: 22 },
    { wch: 24 },
    { wch: 28 },
    { wch: 18 },
    { wch: 28 },
    { wch: 50 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");
  XLSX.writeFile(
    workbook,
    `diyan-exports-enquiries-${getExportTimestamp()}.xlsx`
  );
}
