import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChunkList } from "../../../src/components/knowledge/ChunkList";
import { KnowledgeChunk } from "../../../src/lib/api/knowledge";

const mockChunks: KnowledgeChunk[] = [
  {
    id: "b3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e",
    interview_id: "e7f8a9b0-c1d2-4e3f-8a4b-5c6d7e8f9a0b",
    club_id: "c1a2b3c4-d5e6-4f70-8a9b-0c1d2e3f4a5b",
    project_id: null,
    content:
      "The hackathon website was deployed via Cloudflare Pages using a GitHub Action on push to main.",
    chunk_index: 0,
    token_count: 18,
    topic: "workflows",
    source_message_ids: ["a2b3c4d5-e6f7-4a80-9b1c-2d3e4f5a6b7c"],
    speaker: "Senior Member",
    redacted: true,
    created_at: "2026-03-15T10:20:00Z",
  },
];

describe("ChunkList", () => {
  it("renders empty state when no chunks are provided", () => {
    render(<ChunkList chunks={[]} />);
    expect(screen.getByText(/No knowledge chunks found./i)).toBeInTheDocument();
  });

  it("renders chunk content, topic badge, and calls onSelect", () => {
    const onSelect = jest.fn();
    render(<ChunkList chunks={mockChunks} onSelect={onSelect} />);

    expect(screen.getByText(/Chunk #1/i)).toBeInTheDocument();
    expect(screen.getByText("workflows")).toBeInTheDocument();
    expect(screen.getByText("PII Redacted")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalledWith(mockChunks[0]);
  });
});
