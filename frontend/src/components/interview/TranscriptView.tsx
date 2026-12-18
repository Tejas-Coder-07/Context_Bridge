import React from "react";
import { TranscriptMessage } from "../../lib/api/interview";

export interface TranscriptViewProps {
  messages: TranscriptMessage[];
}

export function TranscriptView({ messages }: TranscriptViewProps) {
  if (messages.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No transcript messages recorded.
      </div>
    );
  }

  return (
    <section
      className="rounded-xl border border-slate-200 bg-white shadow-sm"
      aria-label="Interview transcript"
    >
      <div className="border-b border-slate-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Full Transcript ({messages.length} turns)
        </h2>
      </div>
      <ol className="divide-y divide-slate-100">
        {messages.map((msg) => (
          <li key={msg.id} className="px-4 py-3">
            <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700">
                  {msg.role === "ai" ? "Interviewer (AI)" : "Interviewee"}
                </span>
                {msg.topic && (
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                    {msg.topic.replace("_", " ")}
                  </span>
                )}
              </div>
              <time dateTime={msg.created_at}>
                {new Date(msg.created_at).toLocaleString()}
              </time>
            </div>
            <p className="text-sm text-slate-800">{msg.content}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
