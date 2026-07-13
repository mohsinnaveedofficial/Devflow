"use client";
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { motion } from "framer-motion";

import {
  Home,
  FolderKanban,
  CheckSquare,
  GitPullRequest,
  MessageSquare,
  FileText,
  PenTool,
  Calendar,
  BarChart3,
  Sparkles,
  Settings,
  Search,
  Bell,
  Command,
  GitBranch,
  Zap,
  Plus,
  Inbox,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import QuickCreateDialog from "@/components/QuickCreateDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

function WorkSpaceLayout({ children }) {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean);

  const formattedSegment = segment.map(
    (seg) => seg.charAt(0).toUpperCase() + seg.slice(1),
  );

  const nav = [
    {
      group: "Workspace",
      items: [
        { href: "/workspace", label: "Home", icon: Home },
        { href: "/workspace/projects", label: "Projects", icon: FolderKanban },
        {
          href: "/workspace/kanban",
          label: "Tasks",
          icon: CheckSquare,
          badge: 12,
        },
        { href: "/workspace/sprints", label: "Sprints", icon: Zap },
      ],
    },
    {
      group: "Code",
      items: [
        { href: "/workspace/repos", label: "Repositories", icon: GitBranch },
        {
          href: "/workspace/pulls",
          label: "Pull Requests",
          icon: GitPullRequest,
          badge: 4,
        },
      ],
    },
    {
      group: "Collaborate",
      items: [
        {
          href: "/workspace/chat",
          label: "Chat",
          icon: MessageSquare,
          dot: true,
        },
        { href: "/workspace/docs", label: "Documents", icon: FileText },
        { href: "/workspace/whiteboard", label: "Whiteboard", icon: PenTool },
        { href: "/workspace/calendar", label: "Calendar", icon: Calendar },
      ],
    },
    {
      group: "Intelligence",
      items: [
        { href: "/workspace/analytics", label: "Analytics", icon: BarChart3 },
        { href: "/workspace/ai", label: "AI Assistant", icon: Sparkles },
      ],
    },
  ];

  const notifs = [
    { t: "Jordan requested review on PR #284", when: "2m", to: "/pulls" },
    { t: "AI Copilot: 3 sprint risks flagged", when: "14m", to: "/ai" },
    { t: "Maya commented on Auth RFC", when: "22m", to: "/docs" },
    { t: "Leo deployed v2.18 to prod", when: "1h", to: "/repos" },
  ];

  return (
    <div className="  mesh-bg text-foreground">
      <div className="flex">
        <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border/60 h-screen sticky top-0 px-3 py-4 glass">
          <div className="">
            <div className="flex p-2 items-center gap-2">
              <div className="bg-gradient-to-br from-violet to-electric size-8 rounded-lg flex justify-center items-center">
                <Sparkles className="size-4 text-white"></Sparkles>
              </div>

              <h2 className="text-xl font-semibold font-display tracking-tight  text-white">
                DevSphere
              </h2>
            </div>
            <div className="relative mt-3 mx-1">
              <Search className="size-3.5  absolute left-3 top-1/2 -translate-1/2 text-muted-foreground" />
              <input className="w-full rounded-lg bg-surface-2/60 hover:bg-surface-2 border border-border pl-8 pr-12 py-2 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-violet/50" />

              <kbd className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[10px] px-1.5 py-0.5 rounded bg-background/60 border border-border">
                ⌘K
              </kbd>
            </div>
          </div>

          <nav className="mt-5 flex-1 overflow-y-auto pr-1 space-y-5 ">
            {nav.map((g) => (
              <div key={g.group}>
                <h4 className="text-muted-foreground/70 px-3 mb-1 uppercase font-semibold text-[10px]">
                  {g.group}
                </h4>

                <div className="space-y-0.5">
                  {g.items.map((it) => {
                    const active = pathname === it.href;
                    const Icon = it.icon;
                    return (
                      <Link
                        key={it.href}
                        href={it.href}
                        className={`group relative flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${active ? "bg-surface-2 text-foreground shadow-sm" : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-gradient-to-b from-violet to-electric"
                          />
                        )}
                        <Icon className="size-4 shrink-0" />
                        <span className="truncate">{it.label}</span>
                        {"badge" in it && it.badge ? (
                          <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-violet/15 text-violet font-medium">
                            {it.badge}
                          </span>
                        ) : null}
                        {"dot" in it && it.dot ? (
                          <span className="ml-auto size-1.5 rounded-full bg-emerald animate-[pulse-dot_1.6s_ease-in-out_infinite]" />
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <Link
            href="/settings"
            className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-surface/60"
          >
            <Settings className="size-4" /> Settings
          </Link>

          <div className="mt-3 p-3 rounded-xl border border-border bg-gradient-to-br from-violet/10 to-electric/10">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Sparkles className="size-3.5 text-violet" /> Copilot Pro
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
              Unlimited AI reviews, sprint planning & enterprise search.
            </p>
            <button
              onClick={() =>
                toast.success("Upgrade flow started — payment sheet demo")
              }
              className="mt-2 w-full text-xs font-medium rounded-md bg-gradient-to-r from-violet to-electric py-1.5 text-white shadow-[0_8px_20px_-8px_oklch(0.68_0.22_295/0.7)] hover:opacity-95"
            >
              Upgrade
            </button>
          </div>
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <header className=" sticky top-0 z-20 glass border-b border-border/60">
            <div className=" flex items-center gap-3 px-4 lg:px-6 h-14 ">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground ">
                Acme Inc
                {formattedSegment.map((seg, idx) => (
                  <React.Fragment key={idx}>
                    <ChevronRight className="size-3 hidden sm:inline" />
                    {seg}
                  </React.Fragment>
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <Link
                  href="/admin"
                  className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-violet/30 bg-violet/10 px-3 py-1.5 text-xs text-violet hover:bg-violet/20"
                >
                  Admin Console →
                </Link>
                <QuickCreateDialog
                  trigger={
                    <button className="hidden md:inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-surface-2">
                      <Command className="size-3.5" /> Quick create
                    </button>
                  }
                />
                <DropdownMenu>
                  <DropdownMenuTrigger className="size-9 grid place-items-center rounded-lg border border-border bg-surface/60 hover:bg-surface-2 relative">
                    <Bell className="size-4" />
                    <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72">
                    <DropdownMenuLabel className="flex justify-between">
                      Notifications{" "}
                      <button
                        onClick={() => toast.success("All caught up")}
                        className="text-[11px] text-violet hover:underline"
                      >
                        Mark all read
                      </button>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifs.map((n, i) => (
                      <DropdownMenuItem key={i} asChild>
                        <Link to={n.to} className="flex items-start gap-2 py-2">
                          <span className="size-1.5 mt-1.5 rounded-full bg-violet" />
                          <div className="flex-1">
                            <div className="text-xs">{n.t}</div>
                            <div className="text-[10px] text-muted-foreground">
                              {n.when} ago
                            </div>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link
                  href="/workspace/ai"
                  className="size-9 grid place-items-center rounded-lg border border-border bg-gradient-to-br from-violet/20 to-electric/20 hover:from-violet/30 hover:to-electric/30"
                  title="Ask Copilot"
                >
                  <Sparkles className="size-4 text-violet" />
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex -space-x-2">
                    {["AK", "JS", "MR"].map((i, idx) => (
                      <div
                        key={i}
                        className="size-8 rounded-full bg-gradient-to-br from-electric to-violet border-2 border-background grid place-items-center text-[10px] font-semibold text-white"
                        style={{ zIndex: 10 - idx }}
                      >
                        {i}
                      </div>
                    ))}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Ava Kim · Staff Eng</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/settings">Settings</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/admin">Admin console</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/auth/login">Sign out</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>
          <main className="flex-1 min-w-0 "> {children}</main>
        </div>
      </div>
    </div>
  );
}

export default WorkSpaceLayout;


