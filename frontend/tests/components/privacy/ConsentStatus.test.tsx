import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ConsentStatus } from "../../../src/components/privacy/ConsentStatus";
import { ConsentRecord } from "../../../src/lib/api/privacy";

const activeConsent: ConsentRecord = {
  id: "d4e5f6a7-b8c9-4d0e-9f1a-2b3c4d5e6f70",
  user_id: "8a1e4c2b-9d3f-4a6e-b2c1-7f8d9e0a1b2c",
  interview_id: "e7f8a9b0-c1d2-4e3f-8a4b-5c6d7e8f9a0b",
  granted: true,
  scope: ["knowledge_base"],
  granted_at: "2026-03-15T10:00:00Z",
  revoked_at: null,
};

describe("ConsentStatus", () => {
  it("renders empty state when no consent records exist", () => {
    render(<ConsentStatus consents={[]} />);
    expect(screen.getByText(/No consent records found./i)).toBeInTheDocument();
  });

  it("renders active consent and triggers onRevoke", () => {
    const onRevoke = jest.fn();
    render(<ConsentStatus consents={[activeConsent]} onRevoke={onRevoke} />);

    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("knowledge_base")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Revoke Consent/i }));
    expect(onRevoke).toHaveBeenCalledWith(activeConsent.id);
  });

  it("hides revoke button when consent is already revoked", () => {
    render(
      <ConsentStatus
        consents={[
          { ...activeConsent, granted: false, revoked_at: "2026-03-16T10:00:00Z" },
        ]}
        onRevoke={jest.fn()}
      />
    );
    expect(screen.getByText("Revoked")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Revoke Consent/i })
    ).not.toBeInTheDocument();
  });
});
