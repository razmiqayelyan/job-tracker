export interface User {
  id: string;
  email: string;
  username: string | null;
  created_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  label: string;
  is_active: boolean;
  full_name: string | null;
  title: string | null;
  summary: string | null;
  skills: string[] | null;
  experience_years: number | null;
  experience_entries: ExperienceEntry[] | null;
  education: EducationEntry[] | null;
  preferred_roles: string[] | null;
  preferred_locations: string[] | null;
  salary_min: number | null;
  salary_max: number | null;
  resume_url: string | null;
  updated_at: string | null;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
}

export interface EducationEntry {
  school: string;
  degree: string;
  field: string;
  year: number;
}

export interface Job {
  id: string;
  source: string;
  url: string | null;
  title: string;
  company: string;
  location: string | null;
  salary_min: number | null;
  salary_max: number | null;
  description: string | null;
  requirements: string[] | null;
  skills_extracted: string[] | null;
  job_type: string | null;
  remote_type: string | null;
  is_recruiter: boolean;
  posted_at: string | null;
  scraped_at: string | null;
  match_score: number | null;
  match_explanation: string | null;
  missing_skills: string[] | null;
}

export interface MatchBreakdown {
  id: string;
  job_id: string;
  score_total: number;
  score_skills: number;
  score_experience: number;
  score_role: number;
  score_preferences: number;
  explanation: string | null;
  missing_skills: string[] | null;
  computed_at: string;
}

export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  status: ApplicationStatus;
  notes: string | null;
  resume_version: string | null;
  applied_at: string | null;
  status_updated_at: string;
  created_at: string;
  job_title?: string | null;
  job_company?: string | null;
  job_location?: string | null;
  match_score?: number | null;
}

export type ApplicationStatus =
  | "saved"
  | "applied"
  | "interviewing"
  | "offer"
  | "rejected"
  | "dismissed";

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  "saved",
  "applied",
  "interviewing",
  "offer",
  "rejected",
  "dismissed",
];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  saved: "Saved",
  applied: "Applied",
  interviewing: "Interview",
  offer: "Offer",
  rejected: "Rejected",
  dismissed: "Dismissed",
};

export interface JobListResponse {
  jobs: Job[];
  total: number;
  page: number;
  per_page: number;
}

export interface AnalyticsSummary {
  total_applied: number;
  total_saved: number;
  interviews: number;
  offers: number;
  rejections: number;
  interview_rate: number;
  offer_rate: number;
  rejection_rate: number;
  avg_match_score: number;
}

export interface TimelineEntry {
  week: string;
  count: number;
}

export interface SkillCount {
  skill: string;
  count: number;
}
