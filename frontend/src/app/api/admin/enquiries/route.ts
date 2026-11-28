import { NextRequest, NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/api";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return NextResponse.json(
      { message: "Authentication required." },
      { status: 401 }
    );
  }

  try {
    const backendUrl = getBackendUrl();
    const res = await fetch(`${backendUrl}/admin/enquiries`, {
      method: "GET",
      headers: {
        Authorization: authHeader,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (res.status === 401 || res.status === 403) {
      return NextResponse.json(
        { message: "Invalid username or password." },
        { status: res.status }
      );
    }

    const data: unknown = await res.json().catch(() => null);
    return NextResponse.json(
      data ?? { message: res.statusText || "Request failed" },
      { status: res.status }
    );
  } catch (error) {
    console.error("Error proxying admin enquiries request to backend:", error);
    return NextResponse.json(
      { message: "Unable to connect to the backend server." },
      { status: 502 }
    );
  }
}
