import { useEffect, useState } from "react";

export type TranscriptDoc = {
  _id?: string;
  filename?: string;
  transcript?: string;
  summary?: string;
  created_at?: string;
};

export default function TranscriptList({ onSelect }: { onSelect: (t: TranscriptDoc) => void }) {
  const [transcripts, setTranscripts] = useState<TranscriptDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8000/transcripts")
      .then((res) => res.json())
      .then((data) => {
        const sortedData = Array.isArray(data)
          ? [...data].sort((a, b) => {
              const dateA = new Date(a.created_at || 0).getTime();
              const dateB = new Date(b.created_at || 0).getTime();
              return dateB - dateA;
            })
          : [];
        setTranscripts(sortedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed loading transcripts", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "0.75rem 0" }}>
      {loading ? (
        <div className="loading-container" style={{ padding: "1rem" }}>
          <div className="spinner"></div>
          <p className="loading-text" style={{ fontSize: "0.85rem" }}>Loading history...</p>
        </div>
      ) : transcripts.length === 0 ? (
        <div style={{ padding: "1rem 1.25rem", color: "var(--gray-500)", fontSize: "0.9rem" }}>
          No transcripts yet
        </div>
      ) : (
        <ul style={{ margin: 0, padding: "0 0.5rem" }}>
          {transcripts.map((t) => (
            <li key={t._id || t.filename} style={{ marginBottom: "0.5rem", listStyle: "none" }}>
              <button
                onClick={() => onSelect(t)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "0.875rem 1rem",
                  borderRadius: "0.375rem",
                  border: "1px solid var(--gray-200)",
                  background: "white",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontSize: "0.9rem",
                }}
                onMouseOver={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--gray-50)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "white";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--gray-200)";
                }}
              >
                <div style={{ fontWeight: 600, color: "var(--gray-900)", marginBottom: "0.25rem" }}>
                  {t.filename || "Untitled"}
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--gray-500)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {t.transcript || "No content"}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
