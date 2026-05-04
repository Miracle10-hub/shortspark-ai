"use client";

import React from "react";
import { MessageSquareText } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";

export default function CaptionGenerator() {
  const [description, setDescription] = React.useState("");
  const [platform, setPlatform] = React.useState("tiktok");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");

  const handleGenerate = () => {
    if (!description) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(`Option 1 (Short & Punchy):
This changes everything. 🚀 #shorts #tips

Option 2 (Engagement Focused):
Tag a friend who needs to see this! 👇 Which one are you choosing?

Option 3 (Detailed):
I spent 30 days testing ${description} and the results were insane. Here is exactly what I learned so you don't make the same mistakes I did.

#${platform} #viral #growth #contentcreator`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <GeneratorLayout
      title="Caption Generator"
      description="Write engaging captions and descriptions that drive comments and shares."
      icon={MessageSquareText}
      onGenerate={handleGenerate}
      isGenerating={isGenerating}
      result={result}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Describe your video</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all min-h-[100px]"
            placeholder="e.g. A vlog about my morning routine as a software engineer"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Platform</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
          >
            <option value="tiktok">TikTok</option>
            <option value="reels">Instagram Reels</option>
            <option value="shorts">YouTube Shorts</option>
          </select>
        </div>
      </div>
    </GeneratorLayout>
  );
}
