"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic2, X } from "lucide-react";
import { navGroups } from "@/lib/navigation";
import { useShell } from "@/components/layout/ShellContext";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useShell();

  return (
    <aside
      className={cn(
        "awaaz-gradient-sidebar fixed inset-y-0 left-0 z-50 flex w-[min(100vw-3rem,280px)] flex-col border-r border-white/5 shadow-2xl transition-transform duration-300 ease-out lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:shadow-none",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-white/10 px-4 sm:h-16 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 shadow-inner ring-1 ring-white/20">
            <Mic2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold tracking-tight text-white">Awaaz</p>
            <p className="text-[11px] font-medium text-white/50">Business Console</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-5 last:mb-0 sm:mb-6">
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/settings" && pathname.startsWith("/settings"));
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                        isActive
                          ? "bg-white/15 text-white shadow-sm ring-1 ring-white/10"
                          : "text-white/65 hover:bg-white/8 hover:text-white"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] shrink-0 transition-colors",
                          isActive ? "text-awaaz-accent" : "text-white/50 group-hover:text-white/80"
                        )}
                      />
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-awaaz-accent" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/8 p-3 ring-1 ring-white/10">
          <p className="text-xs font-medium text-white/90">Need help?</p>
          <p className="mt-0.5 text-[11px] text-white/50">+91 94088 66594</p>
        </div>
      </div>
    </aside>
  );
}
