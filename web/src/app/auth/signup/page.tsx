import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-xl mb-4">
            <Sparkles className="w-6 h-6 text-background" />
          </div>
          <h1 className="text-2xl font-bold text-gradient mb-2">Create Account</h1>
          <p className="text-text-secondary">Start creating viral content for free</p>
        </div>
        <div className="p-8 bg-surface border border-border rounded-xl space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full h-11 px-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-white transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input type="password" placeholder="Create a password" className="w-full h-11 px-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-white transition-colors" />
          </div>
          <button className="w-full h-11 bg-accent text-background rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
            Create Account
          </button>
          <div className="text-center text-sm text-text-secondary">
            Already have an account? <Link href="/login" className="text-accent hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
