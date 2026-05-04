"use client";

import React from "react";
import { FileText } from "lucide-react";
import { GeneratorLayout } from "./GeneratorLayout";
import { cn } from "@/lib/utils";

export default function ScriptGenerator() {
  const [topic, setTopic] = React.useState("");
  const [duration, setDuration] = React.useState("30");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");

  const handleGenerate = () => {
    if (!topic) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(`[${duration} Second Script: ${topic}]

00-03s: [HOOK] Did you know that ${topic} is actually the key to scaling your business in 2024?

03-10s: [CONTEXT] Most people think it's about working harder, but it's actually about this one specific workflow.

10-25s: [VALUE] Here are 3 steps to implement this today:
1. Audit your current process.
2. Automate the repetitive parts.
3. Focus only on high-leverage tasks.

25-30s: [CTA] If you want my full breakdown of this strategy, comment "GROW" below and I'll send it to you!`);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <GeneratorLayout
      title="Video Script Generator"
      description="Create high-conversion scripts for your short-form videos."
      icon={FileText}
      onGenerate={handleGenerate}
      isGenerating={isGenerating}
      result={result}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Topic or Key Points</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-background border border-border rounded-button px-4 py-2 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all min-h-[120px]"
            placeholder="What should the script cover?"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-secondary">Duration</label>
          <div className="flex gap-2">
            {["15", "30", "60"].map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={cn(
                  "flex-1 py-2 rounded-button text-sm font-bold border transition-all",
                  duration === d
                    ? "bg-accent text-background border-accent"
                    : "bg-background text-text-secondary border-border hover:border-zinc-600"
                )}
              >
                {d}s
              </button>
            ))}
          </div>
        </div>
      </div>
    </GeneratorLayout>
  );
}
