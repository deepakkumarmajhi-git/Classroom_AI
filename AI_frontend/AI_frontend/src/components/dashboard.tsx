import { useState } from "react";
import LiveRecorder from "./LiveRecorder";
import TextInput from "./TextInput";
import DocumentUploader from "./DocumentUploader";
import type { TranscriptDoc } from "./TranscriptList";

const tabButtonStyle = (active: boolean): React.CSSProperties => ({
  padding: "0.75rem 1.5rem",
  border: "none",
  borderBottom: active ? "3px solid var(--primary)" : "3px solid transparent",
  background: "transparent",
  color: active ? "var(--primary)" : "var(--gray-600)",
  cursor: "pointer",
  fontSize: "0.95rem",
  fontWeight: active ? 600 : 500,
  transition: "all 0.2s ease",
  borderRadius: "0",
});

export default function Dashboard({ selected, onNewTranscript }: { selected: TranscriptDoc | null; onNewTranscript: (transcript: string) => void }) {
  const [activeTab, setActiveTab] = useState("mic");

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "1.5rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ borderBottom: "1px solid var(--gray-200)", marginBottom: 0 }}>
          <button
            style={tabButtonStyle(activeTab === "mic")}
            onClick={() => setActiveTab("mic")}
          >
            🎙 Audio Recording
          </button>
          <button
            style={tabButtonStyle(activeTab === "text")}
            onClick={() => setActiveTab("text")}
          >
            📝 Text Input
          </button>
          <button
            style={tabButtonStyle(activeTab === "doc")}
            onClick={() => setActiveTab("doc")}
          >
            📄 Document Upload
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ maxWidth: "900px" }}>
          {activeTab === "mic" && (
            <div>
              <h2 style={{ marginBottom: "1rem" }}>🎙 Live Audio Recording</h2>
              <LiveRecorder onTranscriptGenerated={onNewTranscript} />
            </div>
          )}
          {activeTab === "text" && (
            <div>
              <h2 style={{ marginBottom: "1rem" }}>📝 Text Input</h2>
              <TextInput onTranscriptGenerated={onNewTranscript} />
            </div>
          )}
          {activeTab === "doc" && (
            <div>
              <h2 style={{ marginBottom: "1rem" }}>📄 Document Upload</h2>
              <DocumentUploader onTranscriptGenerated={onNewTranscript} />
            </div>
          )}

          {selected && (
            <div style={{ marginTop: "2rem", paddingTop: "2rem", borderTop: "2px solid var(--gray-200)" }}>
              <h2 style={{ marginBottom: "1rem", color: "var(--primary)" }}>📖 Selected Transcript</h2>
              <div style={{ marginBottom: "0.5rem" }}>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "var(--secondary)" }}>
                  {selected.filename || "Untitled"}
                </h3>
              </div>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  border: "1px solid var(--gray-300)",
                  padding: "1.25rem",
                  borderRadius: "0.5rem",
                  backgroundColor: "var(--gray-50)",
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  color: "var(--gray-800)",
                  maxHeight: "400px",
                  overflow: "auto",
                }}
              >
                {selected.transcript}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
