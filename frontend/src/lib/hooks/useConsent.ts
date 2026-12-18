"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ConsentRecord,
  ConsentScope,
  DeletionRequestStatus,
  getDeletionStatus,
  getMyConsents,
  recordConsent,
  revokeConsent,
} from "../api/privacy";

export interface UseConsentResult {
  consents: ConsentRecord[];
  deletions: DeletionRequestStatus[];
  isLoading: boolean;
  error: string | null;
  grantConsent: (
    scope: ConsentScope[],
    interviewId?: string | null
  ) => Promise<ConsentRecord | null>;
  revoke: (consentId: string) => Promise<void>;
  reload: () => Promise<void>;
}

export function useConsent(): UseConsentResult {
  const [consents, setConsents] = useState<ConsentRecord[]>([]);
  const [deletions, setDeletions] = useState<DeletionRequestStatus[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [consentList, deletionList] = await Promise.all([
        getMyConsents(),
        getDeletionStatus().catch(() => [] as DeletionRequestStatus[]),
      ]);
      setConsents(consentList);
      setDeletions(deletionList);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load consent status"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const grantConsent = useCallback(
    async (scope: ConsentScope[], interviewId?: string | null) => {
      setError(null);
      try {
        const created = await recordConsent({
          granted: true,
          scope,
          interview_id: interviewId ?? null,
        });
        setConsents((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to record consent"
        );
        return null;
      }
    },
    []
  );

  const revoke = useCallback(async (consentId: string) => {
    setError(null);
    try {
      const updated = await revokeConsent(consentId);
      setConsents((prev) =>
        prev.map((item) => (item.id === consentId ? updated : item))
      );
      const deletionList = await getDeletionStatus().catch(
        () => [] as DeletionRequestStatus[]
      );
      setDeletions(deletionList);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to revoke consent");
    }
  }, []);

  return {
    consents,
    deletions,
    isLoading,
    error,
    grantConsent,
    revoke,
    reload,
  };
}
