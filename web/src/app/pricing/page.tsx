"use client";

import React from "react";
import { Check, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for testing the waters and getting started.",
    features: [
      "5 AI generations per day",
      "Standard script generation",
      "Basic hook generator",
      "Community support",
    ],
    cta: "Get Started",
    href: "/auth/signup",
    highlight: false,
  },
  {
    name: "Premium",
    price: "$29",
    description: "For serious creators who want to dominate short-form.",
    features: [
      "Unlimited generations",
      "Advanced AI models",
      "All 6 content generators",
      "Content calendar planner",
      "Priority 24/7 support",
      "Early access to new features",
    ],
    cta: "Upgrade Now",
    href: "/auth/signup",
    highlight: true,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-text-primary py-20 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient mb-6">
          Simple, Transparent Pricing.
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Choose the plan that's right for your creative journey. No hidden fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <div 
            key={i} 
            className={cn(
              "p-8 rounded-apple border transition-all duration-300 flex flex-col h-full",
              plan.highlight 
                ? "bg-surface border-accent-blue shadow-[0_0_40px_-15px_rgba(59,130,246,0.3)] scale-105" 
                : "bg-surface border-border hover:border-zinc-700"
            )}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-text-secondary mt-1">{plan.description}</p>
              </div>
              {plan.highlight && (
                <div className="bg-accent-blue text-white p-2 rounded-lg">
                  <Zap className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="mb-8">
              <span className="text-5xl font-bold">{plan.price}</span>
              <span className="text-text-secondary text-lg ml-2">/month</span>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-surface-hover border border-border flex items-center justify-center">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <Link 
              href={plan.href}
              className={cn(
                "w-full py-4 rounded-button font-bold text-center transition-all",
                plan.highlight 
                  ? "bg-accent text-background hover:bg-zinc-200" 
                  : "bg-surface-hover border border-border text-text-primary hover:border-zinc-600"
              )}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-20 max-w-3xl mx-auto text-center p-8 rounded-apple border border-dashed border-border bg-surface/50">
        <Sparkles className="w-8 h-8 text-accent mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Need a custom plan for your agency?</h3>
        <p className="text-text-secondary text-sm mb-6">
          We offer enterprise solutions for teams and talent management agencies.
        </p>
        <Link href="mailto:support@shortspark.ai" className="text-accent hover:underline font-medium">
          Contact Sales
        </Link>
      </div>
    </div>
  );
}
