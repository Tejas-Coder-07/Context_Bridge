import React from "react";
import { KnowledgeChunk } from "../../lib/api/knowledge";

export interface ChunkListProps {
  chunks: KnowledgeChunk[];
  selectedChunkId?: string | null;
  onSelect?: (chunk: KnowledgeChunk) => void;
}

export function ChunkList({
  chunks,
  selectedChunkId,
  onSelect,
}: ChunkListProps) {
  if (chunks.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No knowledge chunks found.
      </div>
    );
  }

  return (
    <ul
      className="space-y-3"
      role="list"
      aria-label="Knowledge chunks"
    >
      {chunks.map((chunk) => {
        const isSelected = chunk.id === selectedChunkId;
        return (
          <li key={chunk.id}>
            <button
              type="button"
              onClick={() => onSelect?.(chunk)}
              className={`w-full rounded-xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isSelected
                  ? "border-blue-500 bg-blue-50/50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-700">
                    Chunk #{chunk.chunk_index + 1}
                  </span>
                  {chunk.topic && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium capitalize text-slate-600">
                      {chunk.topic.replace("_", " ")}
                    </span>
                  )}
                  {chunk.redacted && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                      PII Redacted
                    </span>
                  )}
                </div>
                {chunk.speaker && <span>Speaker: {chunk.speaker}</span>}
              </div>
              <p className="line-clamp-3 text-sm text-slate-800">
                {chunk.content}
              </p>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
