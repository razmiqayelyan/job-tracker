"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import JobList from "@/components/jobs/JobList";
import JobFilters from "@/components/jobs/JobFilters";
import Button from "@/components/ui/Button";
import { useJobs } from "@/hooks/useJobs";
import { useProfile } from "@/hooks/useProfile";
import api from "@/lib/api";
import { RefreshCw, Trash2 } from "lucide-react";

function DashboardContent() {
  const searchParams = useSearchParams();
  const initialMinScore = parseInt(searchParams.get("min_score") || "0", 10);

  const [filters, setFilters] = useState({
    search: "",
    min_score: initialMinScore,
    source: "",
    remote_type: "",
    hide_recruiters: false,
    hide_dismissed: true,
    sort_by: "match_score",
  });
  const [page, setPage] = useState(1);
  const [scraping, setScraping] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [scrapeRole, setScrapeRole] = useState("");
  const [scrapeSource, setScrapeSource] = useState("all");
  const { data: profile } = useProfile();

  const { data, isLoading } = useJobs({
    page,
    per_page: 20,
    min_score: filters.min_score || undefined,
    source: filters.source || undefined,
    remote_type: filters.remote_type || undefined,
    search: filters.search || undefined,
    hide_recruiters: filters.hide_recruiters || undefined,
    hide_dismissed: filters.hide_dismissed,
    sort_by: filters.sort_by,
  });

  const handleScrape = async () => {
    setScraping(true);
    try {
      const params = new URLSearchParams({ source: scrapeSource });
      if (scrapeRole) params.set("role", scrapeRole);
      await api.post(`/jobs/scrape?${params}`);
    } catch { /* ignore */ }
    setTimeout(() => setScraping(false), 5000);
  };

  const handleCleanup = async () => {
    setCleaning(true);
    try {
      await api.post("/jobs/cleanup");
    } catch { /* ignore */ }
    setTimeout(() => setCleaning(false), 10000);
  };

  const preferredRoles = profile?.preferred_roles || [];
  const profileTitle = profile?.title || "";

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Header
          title="Job Feed"
          subtitle={data ? `${data.total} jobs found` : "Loading..."}
          action={
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={scrapeSource}
                onChange={(e) => setScrapeSource(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 text-gray-900 bg-white"
              >
                <option value="all">All Sources</option>
                <option value="linkedin">LinkedIn</option>
                <option value="indeed">Indeed</option>
                <option value="glassdoor">SimplyHired</option>
              </select>
              {(preferredRoles.length > 0 || profileTitle) && (
                <select
                  value={scrapeRole}
                  onChange={(e) => setScrapeRole(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 text-gray-900 bg-white max-w-[180px] truncate"
                >
                  <option value="">All roles</option>
                  {profileTitle && <option value={profileTitle}>{profileTitle}</option>}
                  {preferredRoles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              )}
              <Button
                variant="secondary"
                onClick={handleScrape}
                disabled={scraping}
                size="sm"
              >
                <RefreshCw size={14} className={scraping ? "animate-spin" : ""} />
                <span className="ml-1">
                  {scraping ? "Scraping..." : "Scrape"}
                </span>
              </Button>
              <Button
                variant="ghost"
                onClick={handleCleanup}
                disabled={cleaning}
                size="sm"
                title="Remove expired/closed job listings"
              >
                <Trash2 size={14} className={cleaning ? "animate-pulse" : ""} />
                <span className="ml-1">
                  {cleaning ? "Cleaning..." : "Cleanup"}
                </span>
              </Button>
            </div>
          }
        />
        <div className="p-8 space-y-4">
          <JobFilters filters={filters} onChange={setFilters} />
          <JobList jobs={data?.jobs || []} loading={isLoading} />

          {/* Pagination */}
          {data && data.total > 20 && (
            <div className="flex justify-center gap-2 pt-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="px-4 py-2 text-sm text-gray-500">
                Page {page} of {Math.ceil(data.total / 20)}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(data.total / 20)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
        <DashboardContent />
      </Suspense>
    </AuthGuard>
  );
}
