export type InterviewStatus =
  | "in_progress"
  | "paused"
  | "completed"
  | "processed"
  | "deleted";

export type InterviewTopic =
  | "projects"
  | "technical_decisions"
  | "workflows"
  | "contacts"
  | "failures"
  | "events"
  | "handover";

export interface TopicCoverage {
  asked: number;
  minimum: number;
}

export interface InterviewSession {
  id: string;
  club_id: string;
  project_id?: string | null;
  interviewee_id: string;
  consent_id?: string;
  status: InterviewStatus;
  started_at: string;
  completed_at?: string | null;
  coverage?: Record<string, TopicCoverage>;
}

export interface TranscriptMessage {
  id: string;
  role: "ai" | "user";
  content: string;
  topic?: InterviewTopic | null;
  created_at: string;
}

export interface Transcript {
  interview_id: string;
  club_id: string;
  project_id?: string | null;
  interviewee_id: string;
  messages: TranscriptMessage[];
}

export interface InterviewSummary {
  interview_id: string;
  summary: string;
  topics_covered: InterviewTopic[];
  key_takeaways: string[];
  processing_status: "pending" | "processing" | "processed" | "failed";
}

export interface StartInterviewPayload {
  club_id: string;
  project_id?: string | null;
  consent_id: string;
}

export interface SendMessageResponse {
  user_message: TranscriptMessage;
  ai_message: TranscriptMessage;
  interview: InterviewSession;
}

const API_BASE =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL
    ? process.env.NEXT_PUBLIC_API_URL
    : "http://localhost:8000";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? window.localStorage.getItem("cb_token")
      : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText);
    throw new Error(errorText || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function startInterview(
  payload: StartInterviewPayload
): Promise<InterviewSession> {
  return apiRequest<InterviewSession>("/api/interviews", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getInterview(
  interviewId: string
): Promise<{ interview: InterviewSession; messages: TranscriptMessage[] }> {
  return apiRequest<{ interview: InterviewSession; messages: TranscriptMessage[] }>(
    `/api/interviews/${interviewId}`
  );
}

export async function listInterviews(): Promise<InterviewSession[]> {
  return apiRequest<InterviewSession[]>("/api/interviews");
}

export async function sendInterviewMessage(
  interviewId: string,
  content: string
): Promise<SendMessageResponse> {
  return apiRequest<SendMessageResponse>(
    `/api/interviews/${interviewId}/messages`,
    {
      method: "POST",
      body: JSON.stringify({ content }),
    }
  );
}

export async function pauseInterview(
  interviewId: string
): Promise<InterviewSession> {
  return apiRequest<InterviewSession>(`/api/interviews/${interviewId}/pause`, {
    method: "POST",
  });
}

export async function resumeInterview(
  interviewId: string
): Promise<InterviewSession> {
  return apiRequest<InterviewSession>(`/api/interviews/${interviewId}/resume`, {
    method: "POST",
  });
}

export async function completeInterview(
  interviewId: string
): Promise<InterviewSession> {
  return apiRequest<InterviewSession>(
    `/api/interviews/${interviewId}/complete`,
    {
      method: "POST",
    }
  );
}

export async function triggerProcessing(
  interviewId: string
): Promise<{ status: string }> {
  return apiRequest<{ status: string }>(
    `/api/interviews/${interviewId}/process`,
    {
      method: "POST",
    }
  );
}

export async function getTranscript(interviewId: string): Promise<Transcript> {
  return apiRequest<Transcript>(`/api/interviews/${interviewId}/transcript`);
}

export async function getInterviewSummary(
  interviewId: string
): Promise<InterviewSummary> {
  return apiRequest<InterviewSummary>(`/api/interviews/${interviewId}/summary`);
}
