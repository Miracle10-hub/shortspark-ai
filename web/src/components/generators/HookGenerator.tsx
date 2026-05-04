"use client";

import React from "react";
import { Wand2, AlertCircle } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";
import { useGenerator } from "@/hooks/useGenerator";

export default function HookGenerator() {
  const [topic, setTopic] = React.useState("");
  const [targetAudience, setTargetAudience] = React.useState("");
  const [tone, setTone] = React.useState("energetic");
  
  const { generate, isGenerating, result, error } = useGenerator("hooks");

  const handleGenerate = () => {
    if (!topic) return;
    generate({ topic, targetAudience, tone });
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-apple flex items-center gap-3 text-red-400 text-sm animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}
      
      <GeneratorLayout
        title="Viral Hook Generator"
        description="Create attention-grabbing hooks that stop the scroll and increase retention."
        icon={Wand2}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
        result={result}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-secondary">What is your video about?</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
              placeholder="e.g. Daily productivity habits"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-secondary">Target Audience</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
              placeholder="e.g. Busy entrepreneurs"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-secondary">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
            >
              <option value="energetic">Energetic</option>
              <option value="educational">Educational</option>
              <option value="mysterious">Mysterious</option>
              <option value="funny">Funny</option>
            </select>
          </div>
        </div>
      </GeneratorLayout>
    </div>
  );
}
