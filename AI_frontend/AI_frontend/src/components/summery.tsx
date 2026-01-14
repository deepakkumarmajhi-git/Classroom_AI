import { useState, useEffect } from "react";

export default function Summery({ initialText = "", initialSummary = "" }: { initialText?: string; initialSummary?: string }) {
  const [transcript, setTranscript] = useState(initialText);
  const [summary, setSummary] = useState(initialSummary);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTranscript(initialText);
    setSummary(initialSummary);
  }, [initialText, initialSummary]);

  const generateSummary = async () => {
    if (!transcript.trim()) {
      alert("Please enter or select a transcript first");
      return;
    }

    setLoading(true);

    try {
      const resp = await fetch("http://localhost:8000/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await resp.json();

      if (!resp.ok) {
        alert(data.error || "Failed to generate summary");
        return;
      }

      setSummary(data.summary || "");
    } catch (err) {
      console.error(err);
      alert("Server error while generating summary");
    } finally {
      setLoading(false);
    }
  };

  // If there's an initial summary (from history), show only the summary
  if (initialSummary) {
    return (
      <div style={{ animation: "slideUp 0.3s ease-out" }}>
        <h3 style={{ margin: "0 0 1rem 0", color: "var(--primary)" }}>Summary</h3>
        <div
          style={{
            padding: "1rem",
            borderRadius: "0.5rem",
            backgroundColor: "var(--gray-50)",
            border: "1px solid var(--gray-200)",
          }}
        >
          <div
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: "1.6",
              color: "var(--gray-800)",
              fontSize: "0.9rem",
            }}
          >
            {summary}
          </div>
        </div>
      </div>
    );
  }

  // Otherwise, show the generation interface
  return (
    <div>
      <h3 style={{ margin: "0 0 1rem 0", color: "var(--primary)" }}>Generate Summary</h3>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500, fontSize: "0.9rem" }}>
          Transcript Text
        </label>
        <textarea
          rows={6}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Enter or paste transcript here..."
          disabled={loading}
          style={{
            width: "100%",
            padding: "0.875rem",
            border: "1px solid var(--gray-300)",
            borderRadius: "0.5rem",
            fontFamily: "inherit",
            fontSize: "0.9rem",
            resize: "vertical",
            boxSizing: "border-box",
            opacity: loading ? 0.6 : 1,
          }}
        />
      </div>

      <button
        onClick={generateSummary}
        disabled={loading}
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          marginBottom: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}
      >
        {loading && <div className="spinner" style={{ width: "16px", height: "16px" }} />}
        {loading ? "Generating Summary..." : "Generate Summary"}
      </button>

      {summary && (
        <div
          style={{
            padding: "1rem",
            borderRadius: "0.5rem",
            backgroundColor: "var(--gray-50)",
            border: "1px solid var(--gray-200)",
            animation: "slideUp 0.3s ease-out",
          }}
        >
          <h4 style={{ margin: "0 0 0.75rem 0", color: "var(--success)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            ✓ Summary Generated
          </h4>
          <div
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: "1.6",
              color: "var(--gray-800)",
              fontSize: "0.9rem",
            }}
          >
            {summary}
          </div>
        </div>
      )}
    </div>
  );
}
