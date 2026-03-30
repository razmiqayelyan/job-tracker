"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin, Building2, DollarSign, ExternalLink, Bookmark, BookmarkX, Send, X, ChevronDown, EyeOff, Eye } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Job, ApplicationStatus } from "@/types";
import { formatSalary, scoreColor, timeAgo } from "@/lib/utils";
import { useCreateApplication, useDeleteApplication } from "@/hooks/useApplications";

interface JobCardProps {
  job: Job;
  applicationId?: string;
  applicationStatus?: ApplicationStatus;
}

export default function JobCard({ job, applicationId, applicationStatus }: JobCardProps) {
  const createApp = useCreateApplication();
  const deleteApp = useDeleteApplication();
  const [showActions, setShowActions] = useState(false);
  const [localStatus, setLocalStatus] = useState<string | null>(applicationStatus || null);

  const handleAction = (status: ApplicationStatus) => {
    createApp.mutate({ job_id: job.id, status }, {
      onSuccess: (data: { id: string }) => {
        setLocalStatus(status);
      },
    });
    setShowActions(false);
  };

  const handleUnsave = () => {
    const id = applicationId;
    if (id) {
      deleteApp.mutate(id, {
        onSuccess: () => setLocalStatus(null),
      });
    } else {
      setLocalStatus(null);
    }
  };

  return (
    <Card className="p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Link
              href={`/jobs/${job.id}`}
              className="text-lg font-semibold text-gray-900 hover:text-blue-600 truncate"
            >
              {job.title}
            </Link>
            {job.url && (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 shrink-0" title="Open on source site">
                <ExternalLink size={16} />
              </a>
            )}
            {job.is_recruiter && <Badge variant="purple">Recruiter</Badge>}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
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
          </div>

          {job.skills_extracted && job.skills_extracted.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {job.skills_extracted.slice(0, 6).map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
              {job.skills_extracted.length > 6 && (
                <Badge>+{job.skills_extracted.length - 6}</Badge>
              )}
            </div>
          )}

          {job.match_explanation && (
            <p className="text-sm text-gray-600 line-clamp-2">
              {job.match_explanation}
            </p>
          )}

          <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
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
            <span>{job.source === "glassdoor" ? "SimplyHired" : job.source}</span>
            <span>{timeAgo(job.scraped_at)}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          {job.match_score !== null && job.match_score !== undefined && (
            <div
              className={`px-3 py-1.5 rounded-lg text-lg font-bold ${scoreColor(
                job.match_score
              )}`}
            >
              {Math.round(job.match_score)}%
            </div>
          )}

          {localStatus ? (
            <div className="flex items-center gap-1">
              <Badge variant={localStatus === "rejected" ? "red" : localStatus === "dismissed" ? "default" : "green"}>
                {localStatus === "saved" ? "Saved" : localStatus === "applied" ? "Applied" : localStatus === "rejected" ? "Rejected" : localStatus === "dismissed" ? "Dismissed" : localStatus}
              </Badge>
              {localStatus === "saved" && (
                <button
                  onClick={handleUnsave}
                  className="text-gray-400 hover:text-red-500 p-1"
                  title="Unsave"
                >
                  <BookmarkX size={14} />
                </button>
              )}
              {localStatus === "dismissed" && (
                <button
                  onClick={handleUnsave}
                  className="text-gray-400 hover:text-green-500 p-1"
                  title="Restore"
                >
                  <Eye size={14} />
                </button>
              )}
            </div>
          ) : (
            <div className="relative">
              <div className="flex gap-1">
                <Button size="sm" variant="secondary" onClick={() => handleAction("saved")}>
                  <Bookmark size={14} />
                  <span className="ml-1">Save</span>
                </Button>
                <button
                  onClick={() => handleAction("dismissed")}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Not interested"
                >
                  <EyeOff size={16} />
                </button>
                <Button size="sm" variant="ghost" onClick={() => setShowActions(!showActions)}>
                  <ChevronDown size={14} />
                </Button>
              </div>
              {showActions && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 min-w-[160px]">
                  <button
                    className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 flex items-center gap-2"
                    onClick={() => handleAction("applied")}
                  >
                    <Send size={14} className="text-blue-500" /> Applied
                  </button>
                  <button
                    className="w-full text-left px-3 py-2 text-sm hover:bg-yellow-50 flex items-center gap-2"
                    onClick={() => handleAction("interviewing")}
                  >
                    <Building2 size={14} className="text-yellow-500" /> Interviewing
                  </button>
                  <button
                    className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 flex items-center gap-2"
                    onClick={() => handleAction("rejected")}
                  >
                    <X size={14} className="text-red-500" /> Rejected
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
