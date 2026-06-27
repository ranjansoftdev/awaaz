"use client";

import { accountStatus } from "@/lib/mock-data";
import { StatusPill } from "@/components/ui/StatusPill";
import { useShell } from "@/components/layout/ShellContext";
import {
  Bell,
  Copy,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Zap,
} from "lucide-react";

function Copyable({ label, value }: { label: string; value: string }) {
  return (
    <button
      type="button"
      className="group flex items-center gap-2 rounded-lg border border-transparent px-2 py-1 text-xs text-slate-600 transition-colors hover:border-border hover:bg-slate-50"
    >
      <span className="font-medium text-slate-400">{label}</span>
      <span className="max-w-[100px] truncate font-mono text-slate-700 sm:max-w-none">
        {value}
      </span>
      <Copy className="h-3 w-3 shrink-0 text-slate-300 group-hover:text-awaaz-primary" />
    </button>
  );
}

export function TopStatusBar() {
  const { toggleSidebar } = useShell();

  return (
    <header className="flex min-h-[56px] shrink-0 items-center gap-2 border-b border-border bg-white/90 px-3 py-2 backdrop-blur-md sm:min-h-[60px] sm:gap-3 sm:px-4 md:px-5">
      <button
        type="button"
        onClick={toggleSidebar}
        className="rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto sm:gap-3">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <StatusPill variant="success" dot className="whitespace-nowrap">
            <span className="hidden sm:inline">API </span>
            {accountStatus.apiStatus}
          </StatusPill>
          <StatusPill variant="warning" className="whitespace-nowrap">
            <MessageCircle className="h-3 w-3 shrink-0" />
            {accountStatus.conversations}
          </StatusPill>
          <StatusPill variant="success" className="hidden whitespace-nowrap sm:inline-flex">
            <Zap className="h-3 w-3 shrink-0" />
            {accountStatus.quality}
          </StatusPill>
        </div>

        <div className="hidden min-w-0 flex-1 md:flex md:max-w-xs lg:max-w-md">
          <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-slate-50/80 px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="search"
              placeholder="Search..."
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="hidden items-center gap-1 xl:flex">
        <Copyable label="Phone" value={accountStatus.phone} />
        <span className="text-slate-200">|</span>
        <Copyable label="WABA" value={accountStatus.waba.slice(0, 8) + "…"} />
        <span className="text-slate-200">|</span>
        <div className="flex items-center gap-1.5 px-2 text-xs text-slate-500">
          <Phone className="h-3.5 w-3.5" />
          {accountStatus.help}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          className="relative rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 sm:p-2.5"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-awaaz-primary to-awaaz-primary-dark text-sm font-bold text-white shadow-sm sm:h-9 sm:w-9"
        >
          U
        </button>
      </div>
    </header>
  );
}
