"use client";

import React, { useEffect, useState } from "react";
import { EntityList } from "../../../components/knowledge/EntityList";
import {
  EntityType,
  KnowledgeEntity,
  listEntities,
} from "../../../lib/api/knowledge";

export default function KnowledgeEntitiesPage() {
  const [entities, setEntities] = useState<KnowledgeEntity[]>([]);
  const [typeFilter, setTypeFilter] = useState<EntityType | "">("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    listEntities(undefined, typeFilter || undefined)
      .then((data) => {
        if (active) setEntities(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load entities"
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [typeFilter]);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Extracted Entities
        </h1>
        <div>
          <label htmlFor="entity-type-filter" className="sr-only">
            Filter by entity type
          </label>
          <select
            id="entity-type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as EntityType | "")}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">All Types</option>
            <option value="person">Person</option>
            <option value="project">Project</option>
            <option value="tool">Tool</option>
            <option value="event">Event</option>
            <option value="organization">Organization</option>
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-rose-600">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">
          Loading entities...
        </p>
      ) : (
        <EntityList entities={entities} />
      )}
    </main>
  );
}
