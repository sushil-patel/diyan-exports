"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Download,
  FileSpreadsheet,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
} from "lucide-react";
import {
  AdminEnquiry,
  exportEnquiriesToCsv,
  exportEnquiriesToXlsx,
  formatEnquiryDate,
} from "@/lib/exportEnquiries";

const AUTH_STORAGE_KEY = "diyan_admin_basic_auth";

function encodeBasicAuth(username: string, password: string): string {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return `Basic ${btoa(binary)}`;
}

export default function AdminEnquiriesClient() {
  const [authHeader, setAuthHeader] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnquiries = useCallback(async (header: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "GET",
        headers: {
          Authorization: header,
        },
        cache: "no-store",
      });

      if (res.status === 401 || res.status === 403) {
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
        setAuthHeader(null);
        setEnquiries([]);
        setError("Invalid username or password.");
        return false;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(body?.message || "Failed to load enquiries.");
        return false;
      }

      const data: AdminEnquiry[] = await res.json();
      setEnquiries(data);
      setAuthHeader(header);
      sessionStorage.setItem(AUTH_STORAGE_KEY, header);
      return true;
    } catch (err) {
      console.error("Failed to fetch admin enquiries:", err);
      setError("Unable to connect to the server.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(AUTH_STORAGE_KEY);
    const timer = window.setTimeout(() => {
      if (saved) {
        void fetchEnquiries(saved).finally(() => setInitializing(false));
      } else {
        setInitializing(false);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchEnquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }
    const header = encodeBasicAuth(username.trim(), password);
    const ok = await fetchEnquiries(header);
    if (ok) {
      setPassword("");
    }
  };

  const handleSignOut = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthHeader(null);
    setEnquiries([]);
    setUsername("");
    setPassword("");
    setSearchQuery("");
    setError(null);
  };

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enquiries;
    return enquiries.filter((item) =>
      [item.name, item.email, item.tel ?? "", item.address ?? "", item.message]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [enquiries, searchQuery]);

  if (initializing) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 text-brand-green animate-spin" />
        <p className="text-sm text-foreground/60">Checking admin session...</p>
      </div>
    );
  }

  if (!authHeader) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white dark:bg-brand-earth/95 rounded-3xl border border-brand-sand dark:border-brand-sand/15 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-brand-green/10 dark:bg-brand-green/20 flex items-center justify-center text-brand-green dark:text-brand-green-light">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-brand-earth dark:text-white">
              Admin Login
            </h1>
            <p className="text-xs text-foreground/60 dark:text-brand-sand/60">
              Sign in with your administrator credentials to view and export enquiries.
            </p>
          </div>

          {error && (
            <div className="flex items-start space-x-2.5 bg-brand-spice/10 border border-brand-spice/20 text-brand-spice dark:text-brand-spice-light p-3.5 rounded-xl text-xs">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="admin-username"
                className="block text-sm font-semibold text-brand-earth dark:text-brand-sand"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full px-4 py-3 rounded-xl border border-brand-sand dark:border-brand-sand/15 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-brand-earth dark:text-brand-sand"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 rounded-xl border border-brand-sand dark:border-brand-sand/15 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-brand-green text-white font-semibold text-sm hover:bg-brand-earth transition-colors disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-earth dark:text-white">
            Enquiries Dashboard
          </h1>
          <p className="text-sm text-foreground/65 dark:text-brand-sand/70 mt-1">
            Showing {filteredEnquiries.length} of {enquiries.length} submitted enquiries
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchEnquiries(authHeader)}
            disabled={loading}
            className="inline-flex items-center px-3.5 py-2 rounded-xl border border-brand-sand dark:border-brand-sand/20 bg-white dark:bg-brand-earth text-sm font-medium hover:bg-brand-sand/40 dark:hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => exportEnquiriesToCsv(filteredEnquiries)}
            disabled={filteredEnquiries.length === 0}
            className="inline-flex items-center px-3.5 py-2 rounded-xl border border-brand-green/30 bg-brand-green/10 text-brand-green dark:text-brand-green-light text-sm font-semibold hover:bg-brand-green/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>

          <button
            type="button"
            onClick={() => exportEnquiriesToXlsx(filteredEnquiries)}
            disabled={filteredEnquiries.length === 0}
            className="inline-flex items-center px-3.5 py-2 rounded-xl bg-brand-green text-white text-sm font-semibold hover:bg-brand-earth transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export XLSX
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center px-3.5 py-2 rounded-xl border border-brand-spice/30 text-brand-spice dark:text-brand-spice-light text-sm font-medium hover:bg-brand-spice/10 transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-start space-x-2.5 bg-brand-spice/10 border border-brand-spice/20 text-brand-spice dark:text-brand-spice-light p-4 rounded-xl text-sm">
          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-foreground/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, email, phone, address, or message..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-sand dark:border-brand-sand/15 bg-white dark:bg-brand-earth/80 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green"
        />
      </div>

      {/* Enquiries Table */}
      <div className="bg-white dark:bg-brand-earth/90 rounded-2xl border border-brand-sand dark:border-brand-sand/15 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-brand-sand dark:divide-brand-sand/15 text-sm">
            <thead className="bg-brand-sand/40 dark:bg-brand-earth">
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-brand-earth/75 dark:text-brand-sand/75">
                <th className="px-4 py-3.5">ID</th>
                <th className="px-4 py-3.5">Submitted</th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Telephone</th>
                <th className="px-4 py-3.5">Address</th>
                <th className="px-4 py-3.5">Requirement Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-sand/60 dark:divide-brand-sand/10">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-foreground/60"
                  >
                    {loading
                      ? "Loading enquiries..."
                      : enquiries.length === 0
                        ? "No enquiries have been submitted yet."
                        : "No enquiries match your search."}
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="hover:bg-brand-sand/20 dark:hover:bg-white/5 align-top"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs text-foreground/70 whitespace-nowrap">
                      #{enquiry.id}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-foreground/70 whitespace-nowrap">
                      {formatEnquiryDate(enquiry.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-brand-earth dark:text-white whitespace-nowrap">
                      {enquiry.name}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <a
                        href={`mailto:${enquiry.email}`}
                        className="text-brand-accent hover:underline"
                      >
                        {enquiry.email}
                      </a>
                    </td>
                    <td className="px-4 py-3.5 text-foreground/80 whitespace-nowrap">
                      {enquiry.tel || "-"}
                    </td>
                    <td className="px-4 py-3.5 text-foreground/80 min-w-[160px]">
                      {enquiry.address || "-"}
                    </td>
                    <td className="px-4 py-3.5 text-foreground/85 min-w-[280px] whitespace-pre-wrap">
                      {enquiry.message}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
