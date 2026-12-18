"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  getKnowledgeOverview,
  KnowledgeOverview,
} from "../../lib/api/knowledge";

export default function KnowledgeOverviewPage() {
  const [overview, setOverview] = useState<KnowledgeOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getKnowledgeOverview()
      .then((data) => {
        if (active) setOverview(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load overview"
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Knowledge Browser
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Explore structured knowledge chunks and extracted entities from club
          handover interviews.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-rose-600">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/knowledge/chunks"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Knowledge Chunks
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {isLoading ? "…" : overview?.total_chunks ?? 0}
          </p>
          <p className="mt-2 text-sm font-medium text-blue-600">
            Browse chunks &rarr;
          </p>
        </Link>

        <Link
          href="/knowledge/entities"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Extracted Entities
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {isLoading ? "…" : overview?.total_entities ?? 0}
          </p>
          <p className="mt-2 text-sm font-medium text-blue-600">
            Browse entities &rarr;
          </p>
        </Link>
      </div>

      {overview && Object.keys(overview.topics).length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-slate-900">
            Chunks by Topic
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Object.entries(overview.topics).map(([topic, count]) => (
              <div
                key={topic}
                className="rounded-lg bg-slate-50 p-3 text-center"
              >
                <p className="text-xs capitalize text-slate-500">
                  {topic.replace("_", " ")}
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {count}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
