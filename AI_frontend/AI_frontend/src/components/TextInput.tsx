import { useState } from "react";

interface TextInputProps {
  onTranscriptGenerated?: (transcript: string) => void;
}

export default function TextInput({ onTranscriptGenerated }: TextInputProps) {
  const [text, setText] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);

  const submitText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setTranscript("");

    const formData = new FormData();
    formData.append("text", text); // MUST be "text"

    try {
      const response = await fetch("http://localhost:8000/transcribe/text", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Text processing failed");
        return;
      }

      setTranscript(data.transcript);
      onTranscriptGenerated?.(data.transcript);
    } catch (error) {
      console.error(error);
      alert("Server error while sending text");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>📝 Text Input</h3>

      <textarea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type text here..."
        style={{
          width: "100%",
          padding: "0.875rem",
          border: "1px solid var(--gray-300)",
          borderRadius: "0.5rem",
          fontFamily: "inherit",
          fontSize: "0.9rem",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />

      <button onClick={submitText} disabled={loading} style={{ marginTop: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
        {loading && <div className="spinner" style={{ width: "16px", height: "16px" }} />}
        {loading ? "Processing..." : "Submit Text"}
      </button>

      {loading && (
        <div style={{ marginTop: "1.5rem", animation: "slideUp 0.3s ease-out" }}>
          <div className="loading-container">
            <div className="spinner-lg"></div>
            <p className="loading-text">Analyzing your text...</p>
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="progress-bar" style={{ width: "100%" }}>
              <div className="progress-fill" style={{ width: "100%" }}></div>
            </div>
          </div>
        </div>
      )}

      {transcript && (
        <div style={{ marginTop: "1.5rem", animation: "slideUp 0.3s ease-out" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <h4 style={{ margin: 0 }}>🧾 Transcript</h4>
            <span className="success-badge">✓ Processed</span>
          </div>
          <div
            style={{
              whiteSpace: "pre-wrap",
              border: "1px solid var(--gray-200)",
              padding: "1rem",
              borderRadius: "0.5rem",
              backgroundColor: "var(--gray-50)",
              fontSize: "0.9rem",
              lineHeight: "1.5",
            }}
          >
            {transcript}
          </div>
        </div>
      )}
    </div>
  );
}
