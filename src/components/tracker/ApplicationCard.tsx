"use client";
import Link from "next/link";
import { useDraggable } from "@dnd-kit/core";
import { Application } from "@/types";
import { cn, scoreColor, timeAgo } from "@/lib/utils";
import { GripVertical, ExternalLink } from "lucide-react";

interface ApplicationCardProps {
  application: Application;
  isDragging?: boolean;
}

export default function ApplicationCard({
  application,
  isDragging,
}: ApplicationCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: application.id,
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "bg-white rounded-lg border border-gray-200 p-3 shadow-sm",
        isDragging && "shadow-lg opacity-90 rotate-2"
      )}
    >
      <div className="flex items-start gap-2">
        <button
          {...listeners}
          {...attributes}
          className="mt-0.5 text-gray-300 hover:text-gray-500 cursor-grab"
        >
          <GripVertical size={14} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <Link
              href={`/jobs/${application.job_id}`}
              className="text-sm font-medium text-gray-900 hover:text-blue-600 truncate block"
            >
              {application.job_title || "Unknown Job"}
            </Link>
          </div>
          <p className="text-xs text-gray-500 truncate">
            {application.job_company || "Unknown Company"}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {application.match_score != null && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded font-medium ${scoreColor(
                  application.match_score
                )}`}
              >
                {Math.round(application.match_score)}%
              </span>
            )}
            <span className="text-xs text-gray-400">
              {timeAgo(application.status_updated_at)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
