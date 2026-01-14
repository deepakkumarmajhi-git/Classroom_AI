import { useState, useRef } from "react";

export default function LiveRecorder() {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    audioChunksRef.current = [];

    recorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);

    recorder.onstop = async () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const formData = new FormData();
      formData.append("file", blob, "live_audio.webm");

      const res = await fetch("http://localhost:8000/transcribe/audio", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      setTranscript(data.transcript);

      stream.getTracks().forEach(t => t.stop());
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div>
      <h3>🎙 Live Recording</h3>

      {!recording ? (
        <button onClick={startRecording}>Start</button>
      ) : (
        <button onClick={stopRecording}>Stop</button>
      )}

      {transcript && (
        <div style={{ marginTop: "1rem" }}>
          <h4>📝 Transcription</h4>
          <p>{transcript}</p>
        </div>
      )}
    </div>
  );
}
