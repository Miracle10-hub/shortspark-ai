"use client";

import React from "react";
import { Hash } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";

export default function HashtagGenerator() {
  const [topic, setTopic] = React.useState("");
  const [count, setCount] = React.useState("15");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");

  const handleGenerate = () => {
    if (!topic) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(`#${topic.replace(/\s+/g, '')} #viral #foryou #trending #contentcreator #growth #tips #hacks #strategy #success #mindset #motivation #entrepreneur #daily #top`);
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <GeneratorLayout
      title="Hashtag Generator"
      description="Generate a mix of trending and niche-specific hashtags for maximum reach."
      icon={Hash}
      onGenerate={handleGenerate}
      isGenerating={isGenerating}
      result={result}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Video Keyword</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
            placeholder="e.g. Productivity"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Number of Hashtags</label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            min="5"
            max="30"
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
          />
        </div>
      </div>
    </GeneratorLayout>
  );
}
