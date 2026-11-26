import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const backendUrl = getBackendUrl();

    const res = await fetch(`${backendUrl}/api/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data: unknown = await res.json().catch(() => null);
    return NextResponse.json(
      data ?? { message: res.statusText || "Request failed" },
      { status: res.status }
    );
  } catch (error) {
    console.error("Error proxying enquiry request to backend:", error);
    return NextResponse.json(
      { message: "Unable to connect to the server. Please try again later." },
      { status: 502 }
    );
  }
}
