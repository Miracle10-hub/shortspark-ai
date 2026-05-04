"use client";

import React from "react";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface GeneratorLayoutProps {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
  result?: string;
  isGenerating?: boolean;
  onGenerate: () => void;
  generateText?: string;
}

export function GeneratorLayout({
  title,
  description,
  icon: Icon,
  children,
  result,
  isGenerating,
  onGenerate,
  generateText = "Generate Content"
}: GeneratorLayoutProps) {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-surface-hover rounded-lg border border-border">
            <Icon className="w-6 h-6 text-text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-gradient">{title}</h1>
        </div>
        <p className="text-text-secondary mt-2">{description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-surface border border-border p-6 rounded-apple shadow-premium h-fit">
          <div className="space-y-6">
            {children}
            <button
              onClick={onGenerate}
              disabled={isGenerating}
              className="w-full bg-accent text-background py-3 rounded-button font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {generateText}
            </button>
          </div>
        </div>

        {/* Result Section */}
        <div className="bg-surface border border-border rounded-apple shadow-premium flex flex-col min-h-[400px]">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-secondary">Result</h3>
            {result && (
              <button
                onClick={copyToClipboard}
                className="p-2 hover:bg-surface-hover rounded-button transition-colors text-text-secondary hover:text-text-primary flex items-center gap-2 text-xs font-medium"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            )}
          </div>
          <div className="flex-1 p-6 flex flex-col">
            {isGenerating ? (
              <div className="flex-1 flex flex-col justify-center items-center gap-4 text-text-secondary">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
                <p className="animate-pulse">AI is crafting your content...</p>
              </div>
            ) : result ? (
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-text-primary leading-relaxed">
                  {result}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center gap-4 text-text-secondary text-center">
                <div className="w-16 h-16 rounded-full bg-surface-hover flex items-center justify-center border border-border">
                  <Sparkles className="w-8 h-8 opacity-20" />
                </div>
                <p>Fill in the details and click generate to see the magic happen.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
