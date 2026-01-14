import LiveRecorder from "./LiveRecorder";
import DocumentUploader from "./DocumentUploader";
import TextInput from "./TextInput";

export default function InputDashboard() {
  return (
    <div>
      <h1>Input Dashboard</h1>
      <LiveRecorder />
      <DocumentUploader />
      <TextInput />
    </div>
  );
}
