"use client";

import React from "react";
import { api } from "@/lib/api";

export function useGenerator(type: string) {
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [result, setResult] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const generate = async (data: any) => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await api.content.generate(type, data);
      setResult(response.output);
    } catch (err: any) {
      setError(err.message || "Failed to generate content. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generate,
    isGenerating,
    result,
    error,
    setResult
  };
}
