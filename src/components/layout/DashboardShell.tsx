"use client";

import { Sidebar } from "./Sidebar";
import { TopStatusBar } from "./TopStatusBar";
import { ShellProvider, useShell } from "./ShellContext";

function ShellLayout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useShell();

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-page">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopStatusBar />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <ShellProvider>
      <ShellLayout>{children}</ShellLayout>
    </ShellProvider>
  );
}
