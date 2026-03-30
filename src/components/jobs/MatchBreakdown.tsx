"use client";
import { MatchBreakdown as MatchBreakdownType } from "@/types";
import Badge from "@/components/ui/Badge";

interface MatchBreakdownProps {
  match: MatchBreakdownType;
}

const SCORE_BARS = [
  { key: "score_skills", label: "Skills", max: 40, color: "bg-blue-500" },
  { key: "score_experience", label: "Experience", max: 25, color: "bg-green-500" },
  { key: "score_role", label: "Role Fit", max: 20, color: "bg-purple-500" },
  { key: "score_preferences", label: "Preferences", max: 15, color: "bg-orange-500" },
] as const;

export default function MatchBreakdownComponent({ match }: MatchBreakdownProps) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-4xl font-bold text-gray-900">
          {Math.round(match.score_total)}
        </span>
        <span className="text-lg text-gray-400">/100</span>
      </div>

      <div className="space-y-3">
        {SCORE_BARS.map(({ key, label, max, color }) => {
          const score = match[key];
          const pct = (score / max) * 100;
          return (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{label}</span>
                <span className="font-medium">
                  {score.toFixed(1)}/{max}
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${color}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {match.explanation && (
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-sm text-blue-800">{match.explanation}</p>
        </div>
      )}

      {match.missing_skills && match.missing_skills.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Missing Skills:
          </p>
          <div className="flex flex-wrap gap-1">
            {match.missing_skills.map((skill) => (
              <Badge key={skill} variant="red">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
