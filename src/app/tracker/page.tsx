"use client";
import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import KanbanBoard from "@/components/tracker/KanbanBoard";
import { useApplications } from "@/hooks/useApplications";

export default function TrackerPage() {
  const { data: applications, isLoading } = useApplications();

  return (
    <AuthGuard>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Header
          title="Application Tracker"
          subtitle="Drag and drop to update application status"
        />
        <div className="p-8">
          {isLoading ? (
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="w-64 h-96 bg-gray-100 rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : (
            <KanbanBoard applications={applications || []} />
          )}
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}
