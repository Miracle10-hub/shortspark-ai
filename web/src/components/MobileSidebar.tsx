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
  Sparkles,
  X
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

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Sidebar Content */}
      <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-surface border-r border-border p-6 flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-background" />
            </div>
            <h1 className="text-lg font-bold text-gradient">ShortSpark</h1>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-hover rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 text-base font-medium rounded-button transition-all",
                  isActive 
                    ? "bg-secondary text-text-primary" 
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-accent" : "text-text-secondary")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-border space-y-2">
          <Link
            href="/dashboard/settings"
            onClick={onClose}
            className="flex items-center gap-4 px-4 py-3 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-button transition-all"
          >
            <Settings className="w-5 h-5" />
            Settings
          </Link>
          <button className="w-full flex items-center gap-4 px-4 py-3 text-base font-medium text-red-400 hover:bg-red-400/10 rounded-button transition-all">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
