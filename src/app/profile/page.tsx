"use client";
import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ProfileForm from "@/components/profile/ProfileForm";
import ProfileSwitcher from "@/components/profile/ProfileSwitcher";
import ResumeUpload from "@/components/profile/ResumeUpload";
import { useProfile } from "@/hooks/useProfile";

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();

  return (
    <AuthGuard>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Header
          title="Your Profile"
          subtitle="Update your skills, experience, and preferences to improve job matching"
        />
        <div className="p-8 max-w-3xl space-y-6">
          <ProfileSwitcher />
          <ResumeUpload />
          {isLoading ? (
            <div className="bg-white rounded-xl border p-6 animate-pulse space-y-4">
              <div className="h-5 bg-gray-200 rounded w-1/3" />
              <div className="h-10 bg-gray-100 rounded" />
              <div className="h-10 bg-gray-100 rounded" />
            </div>
          ) : profile ? (
            <ProfileForm key={profile.id} profile={profile} />
          ) : null}
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}
