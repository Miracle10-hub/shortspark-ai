"use client";
import React from "react";
import { ChevronLeft, ChevronRight, Plus, MoreHorizontal, Video } from "lucide-react";
import { cn } from "@/lib/utils";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ContentCalendar() {
  return (
    <div className="p-6 bg-surface border border-border rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold">May 2025</h2>
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map(d => <div key={d} className="text-center text-xs text-text-secondary py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {[...Array(32)].map((_, i) => (
          <div key={i} className="min-h-20 p-2 border border-border rounded-lg bg-background hover:bg-secondary transition-colors">
            <span className="text-sm font-medium">{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
