import { useState } from "react";
import Summery from "./summery";

export default function DocumentUploader() {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);

  const uploadDoc = async (file: File) => {
    setLoading(true);
    setTranscript("");

    const formData = new FormData();
    formData.append("file", file); // MUST be "file"

    try {
      const res = await fetch("http://localhost:8000/transcribe/document", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Document processing failed");
        return;
      }

      setTranscript(data.transcript);
    } catch (error) {
      console.error(error);
      alert("Server error while uploading document");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>📄 Upload Document</h3>

      <input
        type="file"
        accept=".pdf,.docx"
        onChange={(e) => e.target.files && uploadDoc(e.target.files[0])}
      />

      {loading && <p>⏳ Processing document...</p>}

      {transcript && (
        <div>
          <h4>🧾 Transcription</h4>
          <pre>{transcript}</pre>
          <Summery />
        </div>
      )}
    </div>
  );
}
