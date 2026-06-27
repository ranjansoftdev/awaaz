"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { settingsSubNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function SettingsShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const pathname = usePathname();

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden bg-page lg:flex-row">
      <aside className="shrink-0 border-b border-border bg-white lg:w-60 lg:border-b-0 lg:border-r">
        <div className="overflow-x-auto lg:overflow-visible">
          <nav className="flex gap-1 p-3 lg:flex-col lg:space-y-1 lg:p-5">
            <p className="hidden px-3 text-xs font-bold uppercase tracking-wider text-muted lg:mb-2 lg:block">
              Developer config
            </p>
            {settingsSubNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "shrink-0 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:whitespace-normal",
                    isActive
                      ? "bg-awaaz-primary/10 text-awaaz-primary"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <h1 className="mb-5 text-xl font-bold tracking-tight text-slate-900 sm:mb-6 sm:text-2xl">
          {title}
        </h1>
        {children}
      </div>
    </main>
  );
}
