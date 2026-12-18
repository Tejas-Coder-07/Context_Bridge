"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SummaryCard } from "../../../../components/interview/SummaryCard";
import { TranscriptView } from "../../../../components/interview/TranscriptView";
import {
  getInterviewSummary,
  getTranscript,
  InterviewSummary,
  TranscriptMessage,
} from "../../../../lib/api/interview";

export default function InterviewSummaryPage() {
  const params = useParams<{ id: string }>();
  const interviewId = params?.id ?? "";

  const [summary, setSummary] = useState<InterviewSummary | null>(null);
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!interviewId) return;
    let active = true;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [summaryData, transcriptData] = await Promise.all([
          getInterviewSummary(interviewId),
          getTranscript(interviewId),
        ]);
        if (!active) return;
        setSummary(summaryData);
        setMessages(transcriptData.messages);
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load interview summary"
        );
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [interviewId]);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-slate-500">
        Loading summary and transcript...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Interview Complete
        </h1>
        <Link
          href="/knowledge/chunks"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Browse Knowledge Base
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-rose-600">
          {error}
        </p>
      )}

      {summary && <SummaryCard summary={summary} />}
      <TranscriptView messages={messages} />
    </main>
  );
}
