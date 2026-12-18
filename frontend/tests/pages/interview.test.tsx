import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import StartInterviewPage from "../../src/app/interview/page";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

jest.mock("../../src/lib/hooks/useConsent", () => ({
  useConsent: () => ({
    grantConsent: jest.fn().mockResolvedValue({
      id: "d4e5f6a7-b8c9-4d0e-9f1a-2b3c4d5e6f70",
    }),
  }),
}));

describe("StartInterviewPage", () => {
  it("renders consent form and validates required consent checkbox", () => {
    render(<StartInterviewPage />);

    expect(
      screen.getByRole("heading", { name: /Start Handover Interview/i })
    ).toBeInTheDocument();

    const clubInput = screen.getByLabelText(/Club ID/i);
    fireEvent.change(clubInput, {
      target: { value: "c1a2b3c4-d5e6-4f70-8a9b-0c1d2e3f4a5b" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Begin Interview/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      /You must grant consent/i
    );
  });
});
