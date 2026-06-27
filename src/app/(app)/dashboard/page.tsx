import { Header } from "@/components/layout/Header";
import { StatCard } from "@/components/ui/StatCard";
import { recentActivity, stats } from "@/lib/mock-data";
import { ArrowRight, Plus, Send } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Overview for Main Business</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/campaigns"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Send className="h-4 w-4" />
              New Campaign
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
            >
              <Plus className="h-4 w-4" />
              Open Inbox
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Message Analytics</h2>
              <select className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div className="flex h-48 items-end justify-between gap-2 px-2">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-md bg-awaaz-primary/80"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] text-slate-400">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-slate-900">Recent Activity</h2>
            <ul className="space-y-4">
              {recentActivity.map((item, i) => (
                <li key={i} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <p className="text-sm font-medium text-slate-900">{item.action}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{item.time}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-semibold text-slate-900">Quick Actions</h2>
            <Link href="/chat" className="flex items-center gap-1 text-sm text-awaaz-primary hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Unread Chats", value: "12", href: "/chat", color: "text-whatsapp" },
              { label: "Pending Templates", value: "3", href: "/templates", color: "text-amber-600" },
              { label: "Scheduled Campaigns", value: "2", href: "/campaigns", color: "text-awaaz-primary" },
              { label: "Credits Balance", value: "₹1,240", href: "/settings", color: "text-emerald-600" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg border border-slate-200 p-4 transition-colors hover:border-awaaz-primary/30 hover:bg-blue-50/50"
              >
                <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                <p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
