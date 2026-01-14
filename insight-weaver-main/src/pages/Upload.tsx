import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Upload as UploadIcon,
  Mic,
  Sparkles,
  ArrowRight,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type InputMethod = "text" | "pdf" | "audio";

const UploadPage = () => {
  const navigate = useNavigate();
  const [activeMethod, setActiveMethod] = useState<InputMethod>("text");
  const [textContent, setTextContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const inputMethods = [
    { id: "text" as InputMethod, icon: FileText, label: "Paste Text", description: "Copy & paste your content" },
    { id: "pdf" as InputMethod, icon: UploadIcon, label: "Upload PDF", description: "Upload document files" },
    { id: "audio" as InputMethod, icon: Mic, label: "Audio", description: "Voice recordings (coming soon)" },
  ];

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    setIsProcessing(true);
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    navigate("/results");
  };

  const canAnalyze = activeMethod === "text" ? textContent.length > 50 : file !== null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Upload Your Content
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Paste text, upload a PDF, or use voice input. We'll transform it into a structured learning map.
            </p>
          </motion.div>

          {/* Input Method Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex gap-2 p-2 bg-muted rounded-2xl">
              {inputMethods.map((method) => (
                <motion.button
                  key={method.id}
                  onClick={() => method.id !== "audio" && setActiveMethod(method.id)}
                  disabled={method.id === "audio"}
                  whileHover={{ scale: method.id !== "audio" ? 1.02 : 1 }}
                  whileTap={{ scale: method.id !== "audio" ? 0.98 : 1 }}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all ${
                    activeMethod === method.id
                      ? "bg-card shadow-soft text-foreground"
                      : method.id === "audio"
                      ? "text-muted-foreground/50 cursor-not-allowed"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <method.icon className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium text-sm">{method.label}</div>
                    <div className="text-xs text-muted-foreground">{method.description}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <AnimatePresence mode="wait">
              {activeMethod === "text" && (
                <motion.div
                  key="text"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="relative"
                >
                  <textarea
                    value={textContent}
                    onChange={(e) => setTextContent(e.target.value)}
                    placeholder="Paste your lecture notes, article, or any text content here... (minimum 50 characters)"
                    className="w-full h-80 p-6 bg-card rounded-2xl border border-border shadow-card resize-none focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-foreground placeholder:text-muted-foreground font-body transition-all"
                  />
                  <div className="absolute bottom-4 right-4 text-sm text-muted-foreground">
                    {textContent.length} characters
                  </div>
                </motion.div>
              )}

              {activeMethod === "pdf" && (
                <motion.div
                  key="pdf"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div
                    onDrop={handleDrop}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    className={`relative h-80 rounded-2xl border-2 border-dashed transition-all flex items-center justify-center ${
                      isDragging
                        ? "border-accent bg-accent/5"
                        : file
                        ? "border-accent bg-accent/5"
                        : "border-border bg-card hover:border-accent/50"
                    }`}
                  >
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    <AnimatePresence mode="wait">
                      {file ? (
                        <motion.div
                          key="file-info"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="text-center"
                        >
                          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/20 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8 text-accent" />
                          </div>
                          <p className="font-medium text-foreground mb-1">{file.name}</p>
                          <p className="text-sm text-muted-foreground mb-4">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setFile(null);
                            }}
                            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X className="w-4 h-4" />
                            Remove file
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="upload-prompt"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="text-center"
                        >
                          <motion.div
                            animate={{ y: isDragging ? -10 : 0 }}
                            className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center"
                          >
                            <UploadIcon className="w-8 h-8 text-muted-foreground" />
                          </motion.div>
                          <p className="font-medium text-foreground mb-1">
                            {isDragging ? "Drop your PDF here" : "Drag & drop your PDF"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            or click to browse files
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Analyze Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <Button
              variant="hero"
              size="xl"
              onClick={handleAnalyze}
              disabled={!canAnalyze || isProcessing}
              className="group min-w-64"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Learning Map
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>

            {!canAnalyze && (
              <p className="mt-4 text-sm text-muted-foreground">
                {activeMethod === "text"
                  ? "Please enter at least 50 characters to analyze"
                  : "Please upload a PDF file to analyze"}
              </p>
            )}
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {[
              { title: "Clear Content", tip: "Use well-structured content for best results" },
              { title: "No Size Limit", tip: "Upload documents of any length" },
              { title: "Privacy First", tip: "Your data is processed securely" },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-muted/50 rounded-xl">
                <h4 className="font-display font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.tip}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UploadPage;
