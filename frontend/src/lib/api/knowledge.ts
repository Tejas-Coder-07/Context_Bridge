import { apiRequest } from "./interview";

export interface KnowledgeChunk {
  id: string;
  interview_id: string;
  club_id: string;
  project_id?: string | null;
  content: string;
  chunk_index: number;
  token_count?: number;
  topic?: string | null;
  source_message_ids?: string[];
  speaker?: string | null;
  redacted?: boolean;
  created_at: string;
}

export type EntityType =
  | "person"
  | "project"
  | "tool"
  | "event"
  | "organization";

export interface KnowledgeEntity {
  id: string;
  club_id: string;
  chunk_id: string;
  name: string;
  type: EntityType;
  canonical_name?: string | null;
  created_at?: string;
}

export interface KnowledgeOverview {
  total_chunks: number;
  total_entities: number;
  topics: Record<string, number>;
}

export interface ChunkFilterParams {
  clubId?: string;
  topic?: string;
  search?: string;
}

export async function getKnowledgeOverview(
  clubId?: string
): Promise<KnowledgeOverview> {
  const query = clubId ? `?club_id=${encodeURIComponent(clubId)}` : "";
  return apiRequest<KnowledgeOverview>(`/api/knowledge/overview${query}`);
}

export async function listChunks(
  params: ChunkFilterParams = {}
): Promise<KnowledgeChunk[]> {
  const searchParams = new URLSearchParams();
  if (params.clubId) searchParams.set("club_id", params.clubId);
  if (params.topic) searchParams.set("topic", params.topic);
  if (params.search) searchParams.set("q", params.search);
  const qs = searchParams.toString();
  return apiRequest<KnowledgeChunk[]>(
    `/api/knowledge/chunks${qs ? `?${qs}` : ""}`
  );
}

export async function getChunk(chunkId: string): Promise<KnowledgeChunk> {
  return apiRequest<KnowledgeChunk>(`/api/knowledge/chunks/${chunkId}`);
}

export async function listEntities(
  clubId?: string,
  type?: EntityType
): Promise<KnowledgeEntity[]> {
  const searchParams = new URLSearchParams();
  if (clubId) searchParams.set("club_id", clubId);
  if (type) searchParams.set("type", type);
  const qs = searchParams.toString();
  return apiRequest<KnowledgeEntity[]>(
    `/api/knowledge/entities${qs ? `?${qs}` : ""}`
  );
}
