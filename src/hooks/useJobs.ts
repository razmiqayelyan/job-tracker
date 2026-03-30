"use client";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { JobListResponse, Job, MatchBreakdown } from "@/types";

interface JobFilters {
  page?: number;
  per_page?: number;
  min_score?: number;
  source?: string;
  remote_type?: string;
  search?: string;
  hide_recruiters?: boolean;
  hide_dismissed?: boolean;
  sort_by?: string;
}

export function useJobs(filters: JobFilters = {}) {
  return useQuery<JobListResponse>({
    queryKey: ["jobs", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          params.set(key, String(value));
        }
      });
      const { data } = await api.get(`/jobs?${params.toString()}`);
      return data;
    },
  });
}

export function useJob(id: string) {
  return useQuery<Job>({
    queryKey: ["job", id],
    queryFn: async () => {
      const { data } = await api.get(`/jobs/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useMatchBreakdown(jobId: string) {
  return useQuery<MatchBreakdown>({
    queryKey: ["match", jobId],
    queryFn: async () => {
      const { data } = await api.get(`/matches/${jobId}`);
      return data;
    },
    enabled: !!jobId,
  });
}
