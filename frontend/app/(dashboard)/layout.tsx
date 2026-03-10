"use client";
// src/app/(dashboard)/layout.tsx
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Command,
  LayoutDashboard,
  FolderGit2,
  Activity,
  Settings,
  Search,
  Plus,
  LogOutIcon,
} from "lucide-react";
import { useAuth, useUser } from "@myauth/next";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  //NOTE: FIX LOGOUT FUNCTIONALITY in MYAUTH

  const { user, logout } = useAuth();
  return (
    <div className="flex min-h-screen bg-black text-white selection:bg-primary/30">
      {/* --- SIDEBAR --- */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/10 bg-zinc-950/50 h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 font-bold tracking-tighter text-white"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 border border-white/10">
              <Command className="h-3.5 w-3.5" />
            </div>
            <span>FauxEndpoint</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
          <p className="px-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            Overview
          </p>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          {/* Active State Example */}
          <Link
            href="/projects"
            className="flex items-center gap-3 px-2 py-2 rounded-md bg-white/10 text-white text-sm font-medium transition-colors"
          >
            <FolderGit2 className="h-4 w-4 text-primary" />
            Projects
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors"
          >
            <Activity className="h-4 w-4" />
            API Logs
          </Link>

          <p className="px-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-6 mb-2">
            System
          </p>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </nav>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/5 transition-colors cursor-pointer">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-sm font-bold text-white">
                  {user?.name?.slice(0, 1).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">
                    {user?.name}
                  </span>
                </div>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40" align="start">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => logout()}>
                <LogOutIcon />
                Logout
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2 text-sm text-zinc-400 font-medium">
            <span className="text-white">JD Workspace</span>
            <span className="text-zinc-600">/</span>
            <span className="text-white">Projects</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/10 bg-zinc-950 text-zinc-400 text-sm w-64 transition-colors focus-within:border-white/30 focus-within:text-white">
              <Search className="h-4 w-4" />
              <input
                type="text"
                placeholder="Search projects..."
                className="bg-transparent border-none outline-none w-full text-sm placeholder:text-zinc-600"
              />
              <kbd className="ml-auto pointer-events-none inline-flex h-5 items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-zinc-400">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </header>

        {/* This is where the Projects Page (or any other page) will render */}
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
