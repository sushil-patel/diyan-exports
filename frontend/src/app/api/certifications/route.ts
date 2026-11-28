import { NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/api";

export async function GET() {
  try {
    const backendUrl = getBackendUrl();
    const res = await fetch(`${backendUrl}/api/certifications`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return NextResponse.json(
        { message: res.statusText || "Request failed" },
        { status: res.status }
      );
    }
    const data: unknown = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error proxying certifications request to backend:", error);
    return NextResponse.json(
      { message: "Unable to connect to the server. Please try again later." },
      { status: 502 }
    );
  }
}
