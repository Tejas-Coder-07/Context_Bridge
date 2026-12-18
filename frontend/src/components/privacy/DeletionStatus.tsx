import React from "react";
import { DeletionRequestStatus } from "../../lib/api/privacy";

export interface DeletionStatusProps {
  deletions: DeletionRequestStatus[];
}

export function DeletionStatus({ deletions }: DeletionStatusProps) {
  if (deletions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No pending or completed deletion requests.
      </div>
    );
  }

  return (
    <ul className="space-y-3" aria-label="Deletion status">
      {deletions.map((item) => (
        <li
          key={item.consent_id}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-900">
              Consent ID: <span className="font-mono text-xs">{item.consent_id}</span>
            </p>
            <p className="text-xs text-slate-500">
              Updated{" "}
              <time dateTime={item.updated_at}>
                {new Date(item.updated_at).toLocaleString()}
              </time>
              {typeof item.deleted_chunks_count === "number" &&
                ` · ${item.deleted_chunks_count} chunks removed`}
            </p>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
              item.status === "deleted"
                ? "bg-slate-100 text-slate-700"
                : item.status === "pending_deletion"
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {item.status.replace("_", " ")}
          </span>
        </li>
      ))}
    </ul>
  );
}
