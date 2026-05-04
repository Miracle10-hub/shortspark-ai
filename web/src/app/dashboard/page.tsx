import React from "react";
import { 
  Wand2, 
  FileText, 
  Hash, 
  TrendingUp, 
  Image as ImageIcon,
  ArrowRight,
  Sparkles,
  Zap,
  BarChart3,
  Clock
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Generations", value: "124", icon: Zap, change: "+12%" },
  { label: "Active Scripts", value: "12", icon: FileText, change: "+3" },
  { label: "Credits Left", value: "850", icon: Sparkles, change: "Refills in 2 days" },
  { label: "Viral Score", value: "A+", icon: BarChart3, change: "Top 5%" },
];

const quickActions = [
  { 
    title: "Viral Hooks", 
    description: "Generate attention-grabbing hooks for your videos.", 
    icon: Wand2, 
    href: "/dashboard/hooks",
    color: "text-blue-400"
  },
  { 
    title: "Video Scripts", 
    description: "Create full scripts for TikTok, Reels, or Shorts.", 
    icon: FileText, 
    href: "/dashboard/scripts",
    color: "text-purple-400"
  },
  { 
    title: "Trending Niches", 
    description: "Find what's currently going viral in your niche.", 
    icon: TrendingUp, 
    href: "/dashboard/trending",
    color: "text-green-400"
  },
  { 
    title: "Thumbnail Text", 
    description: "Convert ideas into high-clickthrough text.", 
    icon: ImageIcon, 
    href: "/dashboard/thumbnails",
    color: "text-orange-400"
  },
];

const recentContent = [
  { id: 1, title: "How to scale SaaS in 2024", type: "Script", date: "2 hours ago", status: "Completed" },
  { id: 2, title: "10 AI tools you didn't know existed", type: "Hooks", date: "5 hours ago", status: "Completed" },
  { id: 3, title: "Fitness Motivation for Devs", type: "Trending", date: "Yesterday", status: "Completed" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-gradient">Welcome back, Creator</h1>
        <p className="text-text-secondary">Here's what's happening with your content today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface border border-border p-6 rounded-apple shadow-premium hover:border-zinc-700 transition-all group">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-surface-hover rounded-lg border border-border group-hover:border-zinc-600 transition-colors">
                <stat.icon className="w-5 h-5 text-text-primary" />
              </div>
              <span className={cn(
                "text-xs font-medium px-2 py-1 rounded-full",
                stat.change.startsWith("+") ? "bg-green-500/10 text-green-400" : "bg-accent-blue/10 text-accent-blue"
              )}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-text-secondary text-sm font-medium">{stat.label}</h3>
              <p className="text-text-primary text-2xl font-semibold mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, i) => (
              <Link key={i} href={action.href} className="block group">
                <div className="bg-surface border border-border p-5 rounded-apple hover:border-zinc-700 transition-all h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className={cn("p-2 bg-surface-hover rounded-lg border border-border", action.color.replace('text-', 'bg-').replace('400', '400/10'))}>
                      <action.icon className={cn("w-5 h-5", action.color)} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-secondary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </div>
                  <h3 className="text-text-primary font-medium">{action.title}</h3>
                  <p className="text-text-secondary text-sm mt-1">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Content */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Recent</h2>
            <Link href="/dashboard/history" className="text-xs text-text-secondary hover:text-text-primary transition-colors">
              View All
            </Link>
          </div>
          <div className="bg-surface border border-border rounded-apple overflow-hidden">
            <div className="divide-y divide-border">
              {recentContent.map((content) => (
                <div key={content.id} className="p-4 hover:bg-surface-hover transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-background rounded border border-border">
                      <Clock className="w-3.5 h-3.5 text-text-secondary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{content.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-accent-blue bg-accent-blue/10 px-1.5 py-0.5 rounded">
                          {content.type}
                        </span>
                        <span className="text-xs text-text-secondary">{content.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full py-3 px-4 bg-surface-hover border border-dashed border-border rounded-apple text-sm text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Generate New Content
          </button>
        </div>
      </div>
    </div>
  );
}


