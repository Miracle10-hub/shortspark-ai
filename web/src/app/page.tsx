import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Zap, FileText, TrendingUp, Shield, Smartphone, Hash } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-text-primary selection:bg-accent selection:text-background">
      <nav className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-background" />
          </div>
          <span className="text-xl font-bold text-gradient tracking-tight">ShortSpark AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <Link href="#features" className="hover:text-text-primary transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link>
          <Link href="/dashboard" className="hover:text-text-primary transition-colors">Dashboard</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden md:block text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Sign In</Link>
          <Link href="/signup" className="h-10 px-5 bg-accent text-background rounded-lg text-sm font-bold flex items-center justify-center hover:bg-accent/90 transition-colors">Get Started Free</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 h-8 px-4 bg-surface border border-border rounded-full text-sm text-text-secondary mb-8">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>AI-Powered Content Creation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gradient tracking-tight mb-6">Go Viral with<br />ShortSpark AI</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">Generate viral hooks, scripts, captions, and hashtags for TikTok, YouTube Shorts, and Instagram Reels in seconds.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="h-12 px-8 bg-accent text-background rounded-xl text-base font-bold flex items-center justify-center hover:bg-accent/90 transition-all">Start Creating Free</Link>
            <Link href="/pricing" className="h-12 px-8 bg-surface border border-border rounded-xl text-base font-bold flex items-center justify-center hover:bg-surface-hover transition-all">View Pricing</Link>
          </div>
        </div>

        <div className="mt-32 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 h-32 bottom-0" />
          <div className="bg-surface border border-border rounded-apple overflow-hidden shadow-2xl">
            <div className="h-10 bg-surface-hover border-b border-border flex items-center px-4 gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="p-8 md:p-12 text-left bg-background/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Video Topic</label>
                    <div className="bg-surface border border-border p-4 rounded-button text-text-primary">How to start a SaaS in 2024 as a solo founder</div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Output Length</label>
                    <div className="flex gap-2">
                      <div className="bg-accent text-background px-4 py-2 rounded-button text-sm font-bold">60 Seconds</div>
                      <div className="bg-surface border border-border px-4 py-2 rounded-button text-sm font-bold text-text-secondary">30 Seconds</div>
                    </div>
                  </div>
                  <button className="w-full bg-accent-blue text-white py-3 rounded-button font-bold flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" />Generate Script
                  </button>
                </div>
                <div className="bg-surface border border-border p-6 rounded-apple space-y-4">
                  <div className="flex items-center gap-2 text-accent-blue font-bold text-sm"><Sparkles className="w-4 h-4" />AI GENERATED SCRIPT</div>
                  <div className="space-y-3">
                    <div className="h-4 bg-zinc-800 rounded w-full" />
                    <div className="h-4 bg-zinc-800 rounded w-5/6" />
                    <div className="h-4 bg-zinc-800 rounded w-4/6" />
                    <div className="h-4 bg-zinc-800 rounded w-full pt-4" />
                    <div className="h-4 bg-zinc-800 rounded w-3/6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-6 tracking-tight">Everything You Need to Go Viral</h2>
          <p className="text-text-secondary max-w-xl mx-auto">Built for creators who want to grow fast.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "Viral Hook Generator", desc: "Craft scroll-stopping hooks that make viewers stay." },
            { icon: FileText, title: "Script Generator", desc: "15, 30, or 60 second scripts for any platform." },
            { icon: Sparkles, title: "Caption Generator", desc: "Engaging captions that boost interactions." },
            { icon: TrendingUp, title: "Trending Niches", desc: "Discover what&apos;s working right now." },
            { icon: Hash, title: "Hashtag Generator", desc: "Perfect hashtags to reach more audience." },
            { icon: Smartphone, title: "Mobile Ready", desc: "Create content from anywhere." },
          ].map((f, i) => (
            <div key={i} className="p-6 bg-surface border border-border rounded-xl hover:border-border/80 transition-colors">
              <f.icon className="w-8 h-8 text-accent mb-4" />
              <h4 className="font-semibold mb-2">{f.title}</h4>
              <p className="text-sm text-text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="max-w-7xl mx-auto px-6 md:px-12 py-32 border-t border-border">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-6 tracking-tight">Simple Pricing</h2>
          <p className="text-text-secondary">Start free, upgrade when you&apos;re ready.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="p-8 bg-surface border border-border rounded-xl">
            <h3 className="text-lg font-bold mb-2">Free</h3>
            <div className="mb-6"><span className="text-4xl font-bold">$0</span><span className="text-text-secondary">/forever</span></div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />5 generations/day</li>
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />Basic generators</li>
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />Email support</li>
            </ul>
            <Link href="/signup" className="w-full h-12 bg-surface border border-border rounded-xl font-bold flex items-center justify-center hover:bg-surface-hover transition-all">Get Started</Link>
          </div>
          <div className="p-8 bg-surface border border-white/20 rounded-xl">
            <h3 className="text-lg font-bold mb-2">Premium</h3>
            <div className="mb-6"><span className="text-4xl font-bold">$19</span><span className="text-text-secondary">/month</span></div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />Unlimited generations</li>
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />All generators</li>
              <li className="flex items-center gap-2 text-sm"><Zap className="w-4 h-4 text-green-500" />Priority support</li>
            </ul>
            <Link href="/dashboard" className="w-full h-12 bg-accent text-background rounded-xl font-bold flex items-center justify-center hover:bg-accent/90 transition-all">Upgrade Now</Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">© 2025 ShortSpark AI. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-text-secondary">
            <Link href="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link>
            <Link href="/login" className="hover:text-text-primary transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
