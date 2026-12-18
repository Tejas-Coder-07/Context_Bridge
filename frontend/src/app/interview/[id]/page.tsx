"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ChatWindow } from "../../../components/interview/ChatWindow";
import { InterviewControls } from "../../../components/interview/InterviewControls";
import { MessageInput } from "../../../components/interview/MessageInput";
import { useInterview } from "../../../lib/hooks/useInterview";

export default function ActiveInterviewPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const interviewId = params?.id ?? "";

  const {
    interview,
    messages,
    isLoading,
    isSending,
    error,
    sendMessage,
    pause,
    resume,
    complete,
  } = useInterview(interviewId);

  const handleComplete = async () => {
    await complete();
    router.push(`/interview/${interviewId}/summary`);
  };

  if (isLoading) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
        Loading interview session...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">
          Handover Interview
        </h1>
        {error && (
          <p role="alert" className="text-sm font-medium text-rose-600">
            {error}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <section
          className="flex h-[70vh] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-3"
          aria-label="Interview chat"
        >
          <ChatWindow messages={messages} isSending={isSending} />
          <MessageInput
            onSend={sendMessage}
            isSending={isSending}
            disabled={
              !interview ||
              interview.status === "paused" ||
              interview.status === "completed" ||
              interview.status === "processed"
            }
          />
        </section>

        <div className="lg:col-span-1">
          {interview && (
            <InterviewControls
              status={interview.status}
              coverage={interview.coverage}
              onPause={pause}
              onResume={resume}
              onComplete={handleComplete}
            />
          )}
        </div>
      </div>
    </main>
  );
}
