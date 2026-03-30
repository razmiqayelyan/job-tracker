"use client";
import { useParams, useRouter } from "next/navigation";
import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import MatchBreakdownComponent from "@/components/jobs/MatchBreakdown";
import { useJob, useMatchBreakdown } from "@/hooks/useJobs";
import { useCreateApplication, useDeleteApplication, useApplications } from "@/hooks/useApplications";
import { formatSalary } from "@/lib/utils";
import {
  ArrowLeft,
  MapPin,
  Building2,
  DollarSign,
  ExternalLink,
  Bookmark,
  BookmarkX,
  Send,
  X,
} from "lucide-react";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { data: job, isLoading } = useJob(id);
  const { data: match } = useMatchBreakdown(id);
  const createApp = useCreateApplication();
  const deleteApp = useDeleteApplication();
  const { data: applications } = useApplications();

  const application = applications?.find((a) => a.job_id === id);

  if (isLoading || !job) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-1/2" />
            <div className="h-64 bg-gray-100 rounded" />
          </div>
        </main>
      </div>
    );
  }

  const handleSave = () => createApp.mutate({ job_id: job.id, status: "saved" });
  const handleApplied = () => createApp.mutate({ job_id: job.id, status: "applied" });
  const handleReject = () => createApp.mutate({ job_id: job.id, status: "rejected" });
  const handleUnsave = () => {
    if (application) deleteApp.mutate(application.id);
  };

  return (
    <AuthGuard>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Header
          title={job.title}
          subtitle={`${job.company || "Unknown"} - ${job.location || "Location not specified"}`}
          action={
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => router.back()}
              >
                <ArrowLeft size={14} />
                <span className="ml-1">Back</span>
              </Button>

              {application ? (
                <div className="flex items-center gap-2">
                  <Badge variant={application.status === "rejected" ? "red" : application.status === "applied" ? "blue" : "green"}>
                    {application.status === "saved" ? "Saved" : application.status === "applied" ? "Applied" : application.status === "interviewing" ? "Interviewing" : application.status}
                  </Badge>
                  <Button size="sm" variant="ghost" onClick={handleUnsave} title="Remove">
                    <BookmarkX size={14} />
                  </Button>
                </div>
              ) : (
                <>
                  <Button size="sm" onClick={handleSave}>
                    <Bookmark size={14} />
                    <span className="ml-1">Save</span>
                  </Button>
                  <Button size="sm" variant="secondary" onClick={handleApplied}>
                    <Send size={14} />
                    <span className="ml-1">Applied</span>
                  </Button>
                  <Button size="sm" variant="ghost" onClick={handleReject} title="Not interested">
                    <X size={14} />
                  </Button>
                </>
              )}

              {job.url && (
                <a href={job.url} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="secondary">
                    <ExternalLink size={14} />
                    <span className="ml-1">Open</span>
                  </Button>
                </a>
              )}
            </div>
          }
        />

        <div className="p-8 grid grid-cols-3 gap-6">
          {/* Main content */}
          <div className="col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Building2 size={14} /> {job.company || "Unknown"}
                </span>
                {job.location && (
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {job.location}
                  </span>
                )}
                {(job.salary_min || job.salary_max) && (
                  <span className="flex items-center gap-1">
                    <DollarSign size={14} />
                    {formatSalary(job.salary_min, job.salary_max)}
                  </span>
                )}
                <Badge
                  variant={
                    job.remote_type === "remote"
                      ? "green"
                      : job.remote_type === "hybrid"
                      ? "yellow"
                      : "default"
                  }
                >
                  {job.remote_type || "Unknown"}
                </Badge>
                {job.is_recruiter && <Badge variant="purple">Recruiter</Badge>}
              </div>

              {job.skills_extracted && job.skills_extracted.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    Required Skills
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {job.skills_extracted.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  Job Description
                </h3>
                <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                  {job.description || "No description available."}
                </div>
              </div>

              {job.requirements && job.requirements.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    Requirements
                  </h3>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {job.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar - Match breakdown */}
          <div className="space-y-6">
            {match && (
              <Card className="p-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">
                  Match Analysis
                </h3>
                <MatchBreakdownComponent match={match} />
              </Card>
            )}

            <Card className="p-4 text-xs text-gray-400">
              <p>Source: {job.source === "glassdoor" ? "SimplyHired" : job.source}</p>
              <p>Scraped: {job.scraped_at ? new Date(job.scraped_at).toLocaleDateString() : "N/A"}</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}
