import React from "react";
import { render, screen } from "@testing-library/react";
import { ChatWindow } from "../../../src/components/interview/ChatWindow";
import { TranscriptMessage } from "../../../src/lib/api/interview";

const mockMessages: TranscriptMessage[] = [
  {
    id: "f1a2b3c4-d5e6-4f70-8a9b-0c1d2e3f4a5b",
    role: "ai",
    content: "Walk me through the main projects you worked on.",
    topic: "projects",
    created_at: "2026-03-15T10:05:05Z",
  },
  {
    id: "a2b3c4d5-e6f7-4a80-9b1c-2d3e4f5a6b7c",
    role: "user",
    content: "I led the hackathon website project and the mentorship portal.",
    topic: "projects",
    created_at: "2026-03-15T10:05:40Z",
  },
];

describe("ChatWindow", () => {
  it("renders empty state when there are no messages", () => {
    render(<ChatWindow messages={[]} />);
    expect(
      screen.getByText(/No messages yet. Your interview will begin shortly./i)
    ).toBeInTheDocument();
  });

  it("renders AI and user messages with topic tags", () => {
    render(<ChatWindow messages={mockMessages} />);
    expect(
      screen.getByText("Walk me through the main projects you worked on.")
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "I led the hackathon website project and the mentorship portal."
      )
    ).toBeInTheDocument();
    expect(screen.getAllByText("projects")).toHaveLength(2);
  });

  it("shows thinking indicator when isSending is true", () => {
    render(<ChatWindow messages={mockMessages} isSending />);
    expect(screen.getByLabelText("AI is thinking")).toBeInTheDocument();
  });
});
