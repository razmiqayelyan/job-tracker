"use client";
import { Search } from "lucide-react";

interface JobFiltersProps {
  filters: {
    search: string;
    min_score: number;
    source: string;
    remote_type: string;
    hide_recruiters: boolean;
    hide_dismissed: boolean;
    sort_by: string;
  };
  onChange: (filters: JobFiltersProps["filters"]) => void;
}

export default function JobFilters({ filters, onChange }: JobFiltersProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search jobs..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {/* Min Score */}
        <div>
          <label className="text-xs font-medium text-gray-500 block mb-1">
            Min Match: {filters.min_score}%
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={filters.min_score}
            onChange={(e) =>
              onChange({ ...filters, min_score: parseInt(e.target.value) })
            }
            className="w-32"
          />
        </div>

        {/* Source */}
        <div>
          <label className="text-xs font-medium text-gray-500 block mb-1">Source</label>
          <select
            value={filters.source}
            onChange={(e) => onChange({ ...filters, source: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="">All</option>
            <option value="linkedin">LinkedIn</option>
            <option value="indeed">Indeed</option>
            <option value="glassdoor">SimplyHired</option>
          </select>
        </div>

        {/* Remote Type */}
        <div>
          <label className="text-xs font-medium text-gray-500 block mb-1">Work Type</label>
          <select
            value={filters.remote_type}
            onChange={(e) => onChange({ ...filters, remote_type: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="">All</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="text-xs font-medium text-gray-500 block mb-1">Sort By</label>
          <select
            value={filters.sort_by}
            onChange={(e) => onChange({ ...filters, sort_by: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="match_score">Match Score</option>
            <option value="posted_at">Date Posted</option>
            <option value="scraped_at">Date Scraped</option>
          </select>
        </div>

        {/* Hide Recruiters */}
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={filters.hide_recruiters}
              onChange={(e) =>
                onChange({ ...filters, hide_recruiters: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            Hide recruiters
          </label>
        </div>

        {/* Hide Dismissed */}
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={filters.hide_dismissed}
              onChange={(e) =>
                onChange({ ...filters, hide_dismissed: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            Hide dismissed
          </label>
        </div>
      </div>
    </div>
  );
}
