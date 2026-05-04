"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Wand2, 
  FileText, 
  MessageSquareText,
  Hash, 
  Calendar, 
  TrendingUp, 
  Image as ImageIcon,
  Settings,
  LogOut,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Wand2, label: "Viral Hooks", href: "/dashboard/hooks" },
  { icon: FileText, label: "Scripts", href: "/dashboard/scripts" },
  { icon: MessageSquareText, label: "Captions", href: "/dashboard/captions" },
  { icon: ImageIcon, label: "Thumbnail Text", href: "/dashboard/thumbnails" },
  { icon: Hash, label: "Hashtags", href: "/dashboard/hashtags" },
  { icon: TrendingUp, label: "Trending Niches", href: "/dashboard/trending" },
  { icon: Calendar, label: "Content Calendar", href: "/dashboard/calendar" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col h-full w-[240px] bg-[#050505] border-r border-border">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-background" />
        </div>
        <h1 className="text-lg font-bold text-gradient">
          ShortSpark
        </h1>
      </div>
      
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-button transition-all",
                isActive 
                  ? "bg-surface text-text-primary" 
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
              )}
            >
              <item.icon className={cn("w-4 h-4", isActive ? "text-accent" : "text-text-secondary")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-border space-y-1">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-button transition-all"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-400/10 rounded-button transition-all">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
