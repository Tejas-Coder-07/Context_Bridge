import React from "react";
import { KnowledgeChunk } from "../../lib/api/knowledge";

export interface ChunkDetailProps {
  chunk: KnowledgeChunk | null;
}

export function ChunkDetail({ chunk }: ChunkDetailProps) {
  if (!chunk) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
        Select a chunk to inspect its full content and metadata.
      </div>
    );
  }

  return (
    <article
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-label="Chunk details"
    >
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-base font-semibold text-slate-900">
          Chunk #{chunk.chunk_index + 1}
        </h2>
        <time className="text-xs text-slate-500" dateTime={chunk.created_at}>
          {new Date(chunk.created_at).toLocaleString()}
        </time>
      </div>

      <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
        {chunk.content}
      </p>

      <dl className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-xs">
        <div>
          <dt className="font-medium text-slate-500">Topic</dt>
          <dd className="mt-0.5 capitalize text-slate-900">
            {chunk.topic ? chunk.topic.replace("_", " ") : "General"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Speaker</dt>
          <dd className="mt-0.5 text-slate-900">
            {chunk.speaker ?? "Anonymous"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Token Count</dt>
          <dd className="mt-0.5 text-slate-900">{chunk.token_count ?? "—"}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">PII Redacted</dt>
          <dd className="mt-0.5 text-slate-900">
            {chunk.redacted ? "Yes" : "No"}
          </dd>
        </div>
      </dl>
    </article>
  );
}
