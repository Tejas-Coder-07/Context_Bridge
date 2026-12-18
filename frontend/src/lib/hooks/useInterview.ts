"use client";

import { useCallback, useEffect, useState } from "react";
import {
  completeInterview,
  getInterview,
  InterviewSession,
  pauseInterview,
  resumeInterview,
  sendInterviewMessage,
  TranscriptMessage,
  triggerProcessing,
} from "../api/interview";

export interface UseInterviewResult {
  interview: InterviewSession | null;
  messages: TranscriptMessage[];
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  complete: () => Promise<void>;
  reload: () => Promise<void>;
}

export function useInterview(interviewId: string): UseInterviewResult {
  const [interview, setInterview] = useState<InterviewSession | null>(null);
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!interviewId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await getInterview(interviewId);
      setInterview(data.interview);
      setMessages(data.messages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load interview");
    } finally {
      setIsLoading(false);
    }
  }, [interviewId]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || !interviewId) return;

      setIsSending(true);
      setError(null);
      try {
        const res = await sendInterviewMessage(interviewId, trimmed);
        setMessages((prev) => [...prev, res.user_message, res.ai_message]);
        setInterview(res.interview);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to send message"
        );
      } finally {
        setIsSending(false);
      }
    },
    [interviewId]
  );

  const pause = useCallback(async () => {
    if (!interviewId) return;
    setError(null);
    try {
      const updated = await pauseInterview(interviewId);
      setInterview(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to pause interview");
    }
  }, [interviewId]);

  const resume = useCallback(async () => {
    if (!interviewId) return;
    setError(null);
    try {
      const updated = await resumeInterview(interviewId);
      setInterview(updated);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to resume interview"
      );
    }
  }, [interviewId]);

  const complete = useCallback(async () => {
    if (!interviewId) return;
    setError(null);
    try {
      const updated = await completeInterview(interviewId);
      setInterview(updated);
      await triggerProcessing(interviewId);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to complete interview"
      );
    }
  }, [interviewId]);

  return {
    interview,
    messages,
    isLoading,
    isSending,
    error,
    sendMessage,
    pause,
    resume,
    complete,
    reload,
  };
}
