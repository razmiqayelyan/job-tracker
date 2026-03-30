"use client";
import AuthGuard from "@/components/auth/AuthGuard";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatsCards from "@/components/analytics/StatsCards";
import {
  ConversionChart,
  TimelineChart,
  TopSkillsChart,
  DailyActivityChart,
  BestChancesChart,
  ScoreDistributionChart,
  SourcesBreakdownChart,
} from "@/components/analytics/Charts";
import api from "@/lib/api";
import { AnalyticsSummary, TimelineEntry, SkillCount } from "@/types";

export default function AnalyticsPage() {
  const { data: summary } = useQuery<AnalyticsSummary>({
    queryKey: ["analytics-summary"],
    queryFn: async () => (await api.get("/analytics/summary")).data,
  });

  const { data: timeline } = useQuery<TimelineEntry[]>({
    queryKey: ["analytics-timeline"],
    queryFn: async () => (await api.get("/analytics/timeline")).data,
  });

  const { data: skills } = useQuery<SkillCount[]>({
    queryKey: ["analytics-skills"],
    queryFn: async () => (await api.get("/analytics/top-skills")).data,
  });

  const { data: dailyActivity } = useQuery({
    queryKey: ["analytics-daily"],
    queryFn: async () => (await api.get("/analytics/daily-activity")).data,
  });

  const { data: bestChances } = useQuery({
    queryKey: ["analytics-best-chances"],
    queryFn: async () => (await api.get("/analytics/best-chances")).data,
  });

  const { data: scoreDistribution } = useQuery({
    queryKey: ["analytics-score-dist"],
    queryFn: async () => (await api.get("/analytics/score-distribution")).data,
  });

  const { data: sourcesBreakdown } = useQuery({
    queryKey: ["analytics-sources"],
    queryFn: async () => (await api.get("/analytics/sources-breakdown")).data,
  });

  return (
    <AuthGuard>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Header
          title="Analytics"
          subtitle="Track your job search progress"
        />
        <div className="p-8 space-y-6">
          {summary && <StatsCards data={summary} />}

          {/* Row 1: Daily activity + Score distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dailyActivity && <DailyActivityChart data={dailyActivity} />}
            {scoreDistribution && <ScoreDistributionChart data={scoreDistribution} />}
          </div>

          {/* Row 2: Best chances + Sources breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {bestChances && <BestChancesChart data={bestChances} />}
            {sourcesBreakdown && <SourcesBreakdownChart data={sourcesBreakdown} />}
          </div>

          {/* Row 3: Conversion + Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {summary && <ConversionChart data={summary} />}
            {timeline && <TimelineChart data={timeline} />}
          </div>

          {/* Row 4: Skills */}
          {skills && skills.length > 0 && <TopSkillsChart data={skills} />}
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}
