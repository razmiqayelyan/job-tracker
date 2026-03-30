"use client";
import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Profile } from "@/types";
import { useUpdateProfile } from "@/hooks/useProfile";
import { X } from "lucide-react";

interface ProfileFormProps {
  profile: Profile;
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const updateProfile = useUpdateProfile();
  const [showSuccess, setShowSuccess] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [form, setForm] = useState({
    label: profile.label || "Default",
    full_name: profile.full_name || "",
    title: profile.title || "",
    summary: profile.summary || "",
    skills: profile.skills || [] as string[],
    experience_years: profile.experience_years || 0,
    preferred_roles: profile.preferred_roles || [] as string[],
    preferred_locations: profile.preferred_locations || [] as string[],
    salary_min: profile.salary_min || 0,
    salary_max: profile.salary_max || 0,
  });
  const [skillInput, setSkillInput] = useState("");
  const [roleInput, setRoleInput] = useState("");
  const [locationInput, setLocationInput] = useState("");

  // Only sync from profile on initial load, not on refetch after save
  useEffect(() => {
    if (profile && !initialized) {
      setForm({
        label: profile.label || "Default",
        full_name: profile.full_name || "",
        title: profile.title || "",
        summary: profile.summary || "",
        skills: profile.skills || [],
        experience_years: profile.experience_years || 0,
        preferred_roles: profile.preferred_roles || [],
        preferred_locations: profile.preferred_locations || [],
        salary_min: profile.salary_min || 0,
        salary_max: profile.salary_max || 0,
      });
      setInitialized(true);
    }
  }, [profile, initialized]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate(form, {
      onSuccess: () => {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      },
    });
  };

  const addTag = (
    field: "skills" | "preferred_roles" | "preferred_locations",
    value: string,
    setter: (v: string) => void
  ) => {
    if (value.trim() && !form[field].includes(value.trim())) {
      setForm({ ...form, [field]: [...form[field], value.trim()] });
      setter("");
    }
  };

  const removeTag = (
    field: "skills" | "preferred_roles" | "preferred_locations",
    value: string
  ) => {
    setForm({ ...form, [field]: form[field].filter((v) => v !== value) });
  };

  return (
    <Card className="p-6">
      {showSuccess && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center justify-between">
          <span className="font-medium">Profile saved successfully!</span>
          <button onClick={() => setShowSuccess(false)} className="text-green-500 hover:text-green-700">
            <X size={16} />
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Profile Name</label>
          <input
            type="text"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            placeholder="e.g. Frontend Dev, Backend Dev..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
          <textarea
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
          <div className="flex flex-wrap gap-1 mb-2">
            {form.skills.map((skill) => (
              <span key={skill} className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm">
                {skill}
                <button type="button" onClick={() => removeTag("skills", skill)}><X size={12} /></button>
              </span>
            ))}
          </div>
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag("skills", skillInput, setSkillInput); } }}
            placeholder="Type skill and press Enter"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
            <input
              type="number"
              value={form.experience_years}
              onChange={(e) => setForm({ ...form, experience_years: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Salary</label>
            <input
              type="number"
              value={form.salary_min}
              onChange={(e) => setForm({ ...form, salary_min: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Salary</label>
            <input
              type="number"
              value={form.salary_max}
              onChange={(e) => setForm({ ...form, salary_max: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Preferred Roles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Roles</label>
          <div className="flex flex-wrap gap-1 mb-2">
            {form.preferred_roles.map((role) => (
              <span key={role} className="flex items-center gap-1 bg-purple-50 text-purple-700 px-2 py-1 rounded-md text-sm">
                {role}
                <button type="button" onClick={() => removeTag("preferred_roles", role)}><X size={12} /></button>
              </span>
            ))}
          </div>
          <input
            type="text"
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag("preferred_roles", roleInput, setRoleInput); } }}
            placeholder="Type role and press Enter"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Preferred Locations */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Locations</label>
          <div className="flex flex-wrap gap-1 mb-2">
            {form.preferred_locations.map((loc) => (
              <span key={loc} className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md text-sm">
                {loc}
                <button type="button" onClick={() => removeTag("preferred_locations", loc)}><X size={12} /></button>
              </span>
            ))}
          </div>
          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag("preferred_locations", locationInput, setLocationInput); } }}
            placeholder="Type location and press Enter (e.g., Remote, New York)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Button type="submit" disabled={updateProfile.isPending}>
          {updateProfile.isPending ? "Saving..." : "Save Profile"}
        </Button>
      </form>
    </Card>
  );
}
