"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import { AnalyticsSummary, TimelineEntry, SkillCount } from "@/types";

interface ConversionChartProps {
  data: AnalyticsSummary;
}

const COLORS = ["#3b82f6", "#22c55e", "#ef4444"];

export function ConversionChart({ data }: ConversionChartProps) {
  const barData = [
    { name: "Interviews", value: data.interview_rate, fill: "#3b82f6" },
    { name: "Offers", value: data.offer_rate, fill: "#22c55e" },
    { name: "Rejections", value: data.rejection_rate, fill: "#ef4444" },
  ];

  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Conversion Rates
      </h3>
      <div className="space-y-3">
        {barData.map((item) => (
          <div key={item.name}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-600">{item.name}</span>
              <span className="text-xs font-bold" style={{ color: item.fill }}>
                {item.value}%
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full transition-all"
                style={{ width: `${Math.max(item.value, 1)}%`, backgroundColor: item.fill }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-lg font-bold text-blue-600">{data.interviews}</p>
          <p className="text-[10px] text-gray-400">Interviews</p>
        </div>
        <div>
          <p className="text-lg font-bold text-green-600">{data.offers}</p>
          <p className="text-[10px] text-gray-400">Offers</p>
        </div>
        <div>
          <p className="text-lg font-bold text-red-600">{data.rejections}</p>
          <p className="text-[10px] text-gray-400">Rejections</p>
        </div>
      </div>
    </Card>
  );
}

interface TimelineChartProps {
  data: TimelineEntry[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    week: new Date(d.week).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Applications Over Time
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={formatted}>
          <XAxis dataKey="week" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

interface TopSkillsChartProps {
  data: SkillCount[];
}

export function TopSkillsChart({ data }: TopSkillsChartProps) {
  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Most Requested Skills
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data.slice(0, 10)} layout="vertical">
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="skill" tick={{ fontSize: 12 }} width={100} />
          <Tooltip />
          <Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

// ---- NEW CHARTS ----

interface DailyActivity {
  day: string;
  count: number;
}

export function DailyActivityChart({ data }: { data: DailyActivity[] }) {
  const formatted = data.map((d) => ({
    ...d,
    day: new Date(d.day).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-1">
        Jobs Scraped (Last 14 Days)
      </h3>
      <p className="text-xs text-gray-400 mb-4">New listings discovered per day</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={formatted}>
          <defs>
            <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="day" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="count"
            stroke="#3b82f6"
            fill="url(#colorJobs)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

interface BestChance {
  id: string;
  title: string;
  company: string;
  location: string;
  remote_type: string;
  score: number;
  skills_score: number;
  experience_score: number;
  role_score: number;
}

const SCORE_COLOR = (score: number) =>
  score >= 75 ? "text-green-600 bg-green-50" : score >= 50 ? "text-blue-600 bg-blue-50" : "text-gray-600 bg-gray-50";

export function BestChancesChart({ data }: { data: BestChance[] }) {
  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-1">
        Best Hiring Chances
      </h3>
      <p className="text-xs text-gray-400 mb-4">Top matched jobs you're most likely to land</p>
      <div className="space-y-2 max-h-[320px] overflow-y-auto">
        {data.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-transparent transition-colors cursor-pointer block"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900 hover:text-blue-600 truncate">{job.title}</p>
              <p className="text-xs text-gray-500 truncate">
                {job.company} &middot; {job.location}
                {job.remote_type === "remote" && (
                  <span className="ml-1 text-green-600 font-medium">Remote</span>
                )}
              </p>
              <div className="flex gap-3 mt-1">
                <span className="text-[10px] text-gray-400">Skills {job.skills_score}/40</span>
                <span className="text-[10px] text-gray-400">Exp {job.experience_score}/25</span>
                <span className="text-[10px] text-gray-400">Role {job.role_score}/20</span>
              </div>
            </div>
            <div className={`px-3 py-1.5 rounded-lg text-lg font-bold shrink-0 ml-3 ${SCORE_COLOR(job.score)}`}>
              {job.score}
            </div>
          </Link>
        ))}
        {data.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">No matched jobs yet</p>
        )}
      </div>
    </Card>
  );
}

interface ScoreBucket {
  range: string;
  count: number;
}

const BUCKET_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"];
const BUCKET_MIN_SCORES = [0, 20, 40, 60, 80];

export function ScoreDistributionChart({ data }: { data: ScoreBucket[] }) {
  const router = useRouter();

  const handleBarClick = (entry: ScoreBucket, index: number) => {
    const minScore = BUCKET_MIN_SCORES[index] || 0;
    router.push(`/dashboard?min_score=${minScore}`);
  };

  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-1">
        Match Score Distribution
      </h3>
      <p className="text-xs text-gray-400 mb-4">How well jobs align with your profile — click a bar to filter</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} style={{ cursor: "pointer" }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="range" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
          <Tooltip formatter={(value: number) => [`${value} jobs`, "Count"]} />
          <Bar
            dataKey="count"
            radius={[4, 4, 0, 0]}
            onClick={(data, index) => handleBarClick(data, index)}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={BUCKET_COLORS[i] || "#8b5cf6"} className="cursor-pointer hover:opacity-80" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

interface SourceBreakdown {
  source: string;
  count: number;
  avg_score: number;
}

const SOURCE_COLORS: Record<string, string> = {
  linkedin: "#0a66c2",
  indeed: "#2557a7",
  glassdoor: "#0caa41",
};

const SOURCE_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  indeed: "Indeed",
  glassdoor: "SimplyHired",
};

export function SourcesBreakdownChart({ data }: { data: SourceBreakdown[] }) {
  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-1">
        Jobs by Platform
      </h3>
      <p className="text-xs text-gray-400 mb-4">Source breakdown with avg match quality</p>
      <div className="grid grid-cols-1 gap-3">
        {data.map((src) => {
          const color = SOURCE_COLORS[src.source] || "#6b7280";
          const maxCount = Math.max(...data.map((d) => d.count), 1);
          const pct = (src.count / maxCount) * 100;
          return (
            <div key={src.source}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium" style={{ color }}>
                  {SOURCE_LABELS[src.source] || src.source}
                </span>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{src.count} jobs</span>
                  <span className="font-medium" style={{ color }}>
                    Avg {src.avg_score}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="h-2.5 rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
        {data.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No data yet</p>
        )}
      </div>
    </Card>
  );
}
