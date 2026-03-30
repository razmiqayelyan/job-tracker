"use client";
import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Profile } from "@/types";
import {
  useAllProfiles,
  useCreateProfile,
  useActivateProfile,
  useDeleteProfile,
} from "@/hooks/useProfile";

export default function ProfileSwitcher() {
  const { data: profiles, isLoading } = useAllProfiles();
  const createProfile = useCreateProfile();
  const activateProfile = useActivateProfile();
  const deleteProfile = useDeleteProfile();
  const [newLabel, setNewLabel] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  if (isLoading || !profiles) return null;

  const handleCreate = () => {
    const label = newLabel.trim() || "New Profile";
    createProfile.mutate(label, {
      onSuccess: () => {
        setNewLabel("");
        setShowCreate(false);
      },
    });
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Profiles</h3>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          <Plus size={14} />
          New
        </button>
      </div>

      {showCreate && (
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreate();
            }}
            placeholder="Profile name..."
            className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <Button
            onClick={handleCreate}
            disabled={createProfile.isPending}
            className="text-xs px-3 py-1.5"
          >
            Add
          </Button>
        </div>
      )}

      <div className="space-y-1.5">
        {profiles.map((p) => (
          <div
            key={p.id}
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
              p.is_active
                ? "bg-blue-50 border border-blue-200 text-blue-800"
                : "bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer"
            }`}
            onClick={() => {
              if (!p.is_active) activateProfile.mutate(p.id);
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              {p.is_active && <Check size={14} className="text-blue-600 shrink-0" />}
              <span className="font-medium truncate">{p.label}</span>
              {p.title && (
                <span className="text-xs text-gray-400 truncate hidden sm:inline">
                  - {p.title}
                </span>
              )}
            </div>
            {!p.is_active && profiles.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProfile.mutate(p.id);
                }}
                className="text-gray-400 hover:text-red-500 shrink-0 ml-2"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
