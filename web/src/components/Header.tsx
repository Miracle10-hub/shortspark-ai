"use client";

import React from "react";
import { User, Bell, Search, Menu } from "lucide-react";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onOpenMobileMenu}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search features..." 
            className="w-full bg-surface border border-border rounded-button pl-10 pr-4 py-1.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent-blue rounded-full border-2 border-background"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-primary">Creator Account</p>
            <p className="text-xs text-text-secondary">Premium Plan</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-surface-hover flex items-center justify-center border border-border cursor-pointer hover:border-text-secondary transition-all">
            <User className="w-5 h-5 text-text-secondary" />
          </div>
        </div>
      </div>
    </header>
  );
}
