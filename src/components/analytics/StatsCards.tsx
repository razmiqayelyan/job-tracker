"use client";
import Card from "@/components/ui/Card";
import { AnalyticsSummary } from "@/types";
import {
  Send,
  BookmarkCheck,
  MessageSquare,
  Award,
  XCircle,
  TrendingUp,
} from "lucide-react";

interface StatsCardsProps {
  data: AnalyticsSummary;
}

const cards = [
  { key: "total_applied", label: "Applied", icon: Send, color: "text-blue-600" },
  { key: "total_saved", label: "Saved", icon: BookmarkCheck, color: "text-gray-600" },
  { key: "interviews", label: "Interviews", icon: MessageSquare, color: "text-yellow-600" },
  { key: "offers", label: "Offers", icon: Award, color: "text-green-600" },
  { key: "rejections", label: "Rejected", icon: XCircle, color: "text-red-600" },
  { key: "avg_match_score", label: "Avg Match", icon: TrendingUp, color: "text-purple-600" },
] as const;

export default function StatsCards({ data }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map(({ key, label, icon: Icon, color }) => (
        <Card key={key} className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon size={18} className={color} />
            <span className="text-xs text-gray-500">{label}</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {key === "avg_match_score"
              ? `${data[key]}%`
              : data[key as keyof AnalyticsSummary]}
          </p>
        </Card>
      ))}
    </div>
  );
}
