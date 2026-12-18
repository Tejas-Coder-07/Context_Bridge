import React from "react";
import { InterviewSummary } from "../../lib/api/interview";

export interface SummaryCardProps {
  summary: InterviewSummary;
}

export function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <section
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-label="Interview summary"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Interview Summary
        </h2>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-700">
          Processing: {summary.processing_status}
        </span>
      </div>

      <p className="mb-6 text-sm leading-relaxed text-slate-700">
        {summary.summary}
      </p>

      {summary.topics_covered.length > 0 && (
        <div className="mb-5">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Topics Covered
          </h3>
          <div className="flex flex-wrap gap-2">
            {summary.topics_covered.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700"
              >
                {topic.replace("_", " ")}
              </span>
            ))}
          </div>
        </div>
      )}

      {summary.key_takeaways.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Key Takeaways
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {summary.key_takeaways.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
