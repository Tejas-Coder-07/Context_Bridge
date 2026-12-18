import { apiRequest } from "./interview";

export type ConsentScope =
  | "knowledge_base"
  | "admin_review"
  | "pilot_evaluation";

export interface ConsentRecord {
  id: string;
  user_id: string;
  interview_id?: string | null;
  granted: boolean;
  scope: ConsentScope[];
  granted_at: string;
  revoked_at?: string | null;
}

export interface DeletionRequestStatus {
  interview_id?: string | null;
  consent_id: string;
  status: "active" | "pending_deletion" | "deleted";
  deleted_chunks_count?: number;
  updated_at: string;
}

export interface RecordConsentPayload {
  interview_id?: string | null;
  granted: boolean;
  scope: ConsentScope[];
}

export async function recordConsent(
  payload: RecordConsentPayload
): Promise<ConsentRecord> {
  return apiRequest<ConsentRecord>("/api/consent", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getMyConsents(): Promise<ConsentRecord[]> {
  return apiRequest<ConsentRecord[]>("/api/consent/me");
}

export async function revokeConsent(consentId: string): Promise<ConsentRecord> {
  return apiRequest<ConsentRecord>(`/api/consent/${consentId}/revoke`, {
    method: "POST",
  });
}

export async function getDeletionStatus(): Promise<DeletionRequestStatus[]> {
  return apiRequest<DeletionRequestStatus[]>("/api/privacy/deletions");
}
