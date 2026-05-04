"use client";

import React from "react";
import { ImageIcon } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";

export default function ThumbnailGenerator() {
  const [topic, setTopic] = React.useState("");
  const [style, setStyle] = React.useState("minimal");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");

  const handleGenerate = () => {
    if (!topic) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(`Thumbnail Text Ideas:

1. "I LOST EVERYTHING" (High Curiosity)
2. "STOP DOING THIS" (Instructional)
3. "THE $10,000 SECRET" (Value Proposition)
4. "DO NOT SKIP" (Urgency)
5. "${topic.toUpperCase()} GUIDE" (Direct)

Design Tips: Use high contrast colors (Yellow on Black) and bold, sans-serif fonts.`);
      setIsGenerating(false);
    }, 1800);
  };

  return (
    <GeneratorLayout
      title="Thumbnail Text Generator"
      description="Create high-CTR text overlays for your video thumbnails."
      icon={ImageIcon}
      onGenerate={handleGenerate}
      isGenerating={isGenerating}
      result={result}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Video Title/Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
            placeholder="e.g. How I made my first $1k online"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Visual Style</label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
          >
            <option value="minimal">Minimalist</option>
            <option value="clickbaity">Clickbaity</option>
            <option value="professional">Professional</option>
            <option value="aesthetic">Aesthetic</option>
          </select>
        </div>
      </div>
    </GeneratorLayout>
  );
}
