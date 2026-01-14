import { useState } from "react";
import "./App.css";
import Dashboard from "./components/dashboard";
import TranscriptList from "./components/TranscriptList";
import type { TranscriptDoc } from "./components/TranscriptList";
import Summery from "./components/summery";

export default function App() {
  const [selected, setSelected] = useState<TranscriptDoc | null>(null);
  const [newTranscript, setNewTranscript] = useState<string>("");

  const handleNewTranscript = (transcript: string) => {
    setNewTranscript(transcript);
    setSelected(null);
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>🎓 Classroom AI Hub</h1>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>📚 History</h2>
          </div>
          <div className="sidebar-content">
            <TranscriptList onSelect={(t) => {
              setSelected(t);
              setNewTranscript("");
            }} />
          </div>
        </aside>

        <main className="main-content">
          <Dashboard selected={selected} onNewTranscript={handleNewTranscript} />
        </main>

        <aside className="right-panel">
          <div className="right-panel-header">
            <h2>✨ Summarization</h2>
          </div>
          <div className="right-panel-content">
            {selected ? (
              <Summery initialText={selected.transcript || ""} initialSummary={selected.summary || ""} />
            ) : newTranscript ? (
              <Summery initialText={newTranscript} initialSummary="" />
            ) : (
              <div className="empty-state">
                <div>
                  <div className="empty-state-icon">⚡</div>
                  <p style={{ margin: "0", fontSize: "0.95rem" }}>
                    Select a transcript from history or create a new input to generate a summary.
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      <footer className="app-footer">
        <p style={{ margin: 0 }}>© 2026 Classroom AI. Powered by OpenAI & Advanced NLP.</p>
      </footer>
    </div>
  );
}
