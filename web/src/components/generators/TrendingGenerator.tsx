"use client";

import React from "react";
import { TrendingUp } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";

export default function TrendingGenerator() {
  const [niche, setNiche] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");

  const handleGenerate = () => {
    if (!niche) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(`Current Trending Topics in ${niche}:

1. [RISING] The "Day in the Life" of a ${niche} specialist (Raw & Unedited style).
2. [VIRAL] 5 Tools for ${niche} that feel illegal to know.
3. [TRENDING] Debunking the biggest myth about ${niche}.
4. [STABLE] Beginner's guide to ${niche} in under 60 seconds.

Recommendation: Focus on the "raw" aesthetic currently trending on TikTok.`);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <GeneratorLayout
      title="Trending Niche Finder"
      description="Discover what topics and formats are currently going viral in your specific niche."
      icon={TrendingUp}
      onGenerate={handleGenerate}
      isGenerating={isGenerating}
      result={result}
      generateText="Find Trends"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Your Niche</label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
            placeholder="e.g. Personal Finance, Fitness, AI"
          />
        </div>
      </div>
    </GeneratorLayout>
  );
}
