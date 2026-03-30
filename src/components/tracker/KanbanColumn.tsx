"use client";
import { useDroppable } from "@dnd-kit/core";
import { Application, ApplicationStatus } from "@/types";
import ApplicationCard from "./ApplicationCard";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  saved: "border-t-gray-400",
  applied: "border-t-indigo-400",
  interviewing: "border-t-yellow-400",
  offer: "border-t-green-400",
  rejected: "border-t-red-400",
  dismissed: "border-t-slate-300",
};

interface KanbanColumnProps {
  status: ApplicationStatus;
  label: string;
  applications: Application[];
}

export default function KanbanColumn({
  status,
  label,
  applications,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex-shrink-0 w-64 bg-gray-50 rounded-xl border-t-4 flex flex-col",
        STATUS_COLORS[status],
        isOver && "ring-2 ring-blue-400 bg-blue-50/30"
      )}
    >
      <div className="px-3 py-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">{label}</h3>
        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
          {applications.length}
        </span>
      </div>
      <div className="flex-1 px-3 pb-3 space-y-2 overflow-y-auto">
        {applications.map((app) => (
          <ApplicationCard key={app.id} application={app} />
        ))}
      </div>
    </div>
  );
}
