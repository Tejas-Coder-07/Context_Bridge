import React from "react";
import { KnowledgeEntity } from "../../lib/api/knowledge";

export interface EntityListProps {
  entities: KnowledgeEntity[];
}

export function EntityList({ entities }: EntityListProps) {
  if (entities.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No entities extracted yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
          <tr>
            <th scope="col" className="px-4 py-3">
              Name
            </th>
            <th scope="col" className="px-4 py-3">
              Type
            </th>
            <th scope="col" className="px-4 py-3">
              Canonical Name
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {entities.map((entity) => (
            <tr key={entity.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">
                {entity.name}
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-700">
                  {entity.type}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-slate-600">
                {entity.canonical_name ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
