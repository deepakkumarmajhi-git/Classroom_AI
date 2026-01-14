import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { LearningMapTree, SummaryCard } from "@/components/LearningMapTree";
import {
  Download,
  Share2,
  ArrowLeft,
  Maximize2,
  Grid3X3,
  List,
} from "lucide-react";

const mockSummary = `This analysis covers the fundamentals of Machine Learning, exploring how computers learn from data without explicit programming. The content delves into supervised and unsupervised learning paradigms, neural network architectures, and practical applications in image recognition and natural language processing.`;

const mockTopics = [
  "Machine Learning",
  "Neural Networks",
  "Supervised Learning",
  "Deep Learning",
  "NLP",
  "Computer Vision",
];

const mockTreeData = [
  {
    id: "1",
    label: "Machine Learning Fundamentals",
    children: [
      {
        id: "1-1",
        label: "Supervised Learning",
        children: [
          { id: "1-1-1", label: "Classification" },
          { id: "1-1-2", label: "Regression" },
          { id: "1-1-3", label: "Decision Trees" },
        ],
      },
      {
        id: "1-2",
        label: "Unsupervised Learning",
        children: [
          { id: "1-2-1", label: "Clustering" },
          { id: "1-2-2", label: "Dimensionality Reduction" },
        ],
      },
      {
        id: "1-3",
        label: "Reinforcement Learning",
        children: [
          { id: "1-3-1", label: "Q-Learning" },
          { id: "1-3-2", label: "Policy Gradients" },
        ],
      },
    ],
  },
  {
    id: "2",
    label: "Neural Networks",
    children: [
      {
        id: "2-1",
        label: "Architecture",
        children: [
          { id: "2-1-1", label: "Layers & Neurons" },
          { id: "2-1-2", label: "Activation Functions" },
          { id: "2-1-3", label: "Backpropagation" },
        ],
      },
      {
        id: "2-2",
        label: "Deep Learning",
        children: [
          { id: "2-2-1", label: "CNN" },
          { id: "2-2-2", label: "RNN" },
          { id: "2-2-3", label: "Transformers" },
        ],
      },
    ],
  },
  {
    id: "3",
    label: "Applications",
    children: [
      { id: "3-1", label: "Computer Vision" },
      { id: "3-2", label: "Natural Language Processing" },
      { id: "3-3", label: "Recommendation Systems" },
    ],
  },
];

type ViewMode = "tree" | "graph";

const ResultsPage = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("tree");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
          >
            <div>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to upload
              </Link>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Your Learning Map
              </h1>
              <p className="text-muted-foreground mt-2">
                Explore the structured breakdown of your content
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* View toggle */}
              <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
                <button
                  onClick={() => setViewMode("tree")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "tree"
                      ? "bg-card shadow-soft text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("graph")}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === "graph"
                      ? "bg-card shadow-soft text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
              </div>

              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
              <Button variant="heroDark" size="sm">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Summary */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-1"
            >
              <SummaryCard summary={mockSummary} keyTopics={mockTopics} />
            </motion.div>

            {/* Right: Learning Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              {viewMode === "tree" ? (
                <LearningMapTree data={mockTreeData} />
              ) : (
                <div className="bg-card rounded-2xl border border-border p-6 shadow-card min-h-[500px]">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                        Visual Knowledge Graph
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Interactive node-based visualization
                      </p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Maximize2 className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Graph visualization */}
                  <div className="relative h-[400px] bg-muted/30 rounded-xl overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 800 400">
                      {/* Connections */}
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        x1="400" y1="80" x2="200" y2="180"
                        className="stroke-border" strokeWidth="2"
                      />
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        x1="400" y1="80" x2="600" y2="180"
                        className="stroke-border" strokeWidth="2"
                      />
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        x1="200" y1="180" x2="100" y2="300"
                        className="stroke-border" strokeWidth="2"
                      />
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        x1="200" y1="180" x2="300" y2="300"
                        className="stroke-border" strokeWidth="2"
                      />
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.7 }}
                        x1="600" y1="180" x2="500" y2="300"
                        className="stroke-border" strokeWidth="2"
                      />
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        x1="600" y1="180" x2="700" y2="300"
                        className="stroke-border" strokeWidth="2"
                      />

                      {/* Central node */}
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <circle cx="400" cy="80" r="40" className="fill-primary" />
                        <text x="400" y="85" textAnchor="middle" className="fill-primary-foreground text-xs font-medium">
                          ML
                        </text>
                      </motion.g>

                      {/* Level 2 nodes */}
                      {[
                        { x: 200, y: 180, label: "Supervised", color: "fill-accent" },
                        { x: 600, y: 180, label: "Neural Nets", color: "fill-accent" },
                      ].map((node, i) => (
                        <motion.g
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                        >
                          <circle cx={node.x} cy={node.y} r="35" className={node.color} />
                          <text x={node.x} y={node.y + 4} textAnchor="middle" className="fill-accent-foreground text-[10px] font-medium">
                            {node.label}
                          </text>
                        </motion.g>
                      ))}

                      {/* Level 3 nodes */}
                      {[
                        { x: 100, y: 300, label: "Classification" },
                        { x: 300, y: 300, label: "Regression" },
                        { x: 500, y: 300, label: "CNN" },
                        { x: 700, y: 300, label: "RNN" },
                      ].map((node, i) => (
                        <motion.g
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                        >
                          <circle cx={node.x} cy={node.y} r="30" className="fill-secondary" />
                          <text x={node.x} y={node.y + 4} textAnchor="middle" className="fill-secondary-foreground text-[9px] font-medium">
                            {node.label}
                          </text>
                        </motion.g>
                      ))}
                    </svg>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Action bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/upload">
              <Button variant="outline" size="lg">
                Analyze Another Document
              </Button>
            </Link>
            <Button variant="hero" size="lg">
              <Download className="w-5 h-5" />
              Download as PDF
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResultsPage;
