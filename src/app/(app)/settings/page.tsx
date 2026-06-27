"use client";

import { Header } from "@/components/layout/Header";
import { useState } from "react";

const tabs = ["General", "Quick Reply", "Notifications", "Billing"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("General");

  return (
    <>
      <Header title="Settings" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex gap-1 border-b border-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-awaaz-primary text-awaaz-primary"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            {activeTab === "General" && (
              <div className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Business Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Main Business"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-awaaz-primary focus:ring-2 focus:ring-awaaz-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    defaultValue="+91 98765 00000"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-awaaz-primary focus:ring-2 focus:ring-awaaz-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Awaaz Support"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-awaaz-primary focus:ring-2 focus:ring-awaaz-primary/20"
                  />
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-awaaz-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
                >
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === "Quick Reply" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">
                  Saved replies your team can insert in live chat by typing / in the message box.
                </p>
                {[
                  { shortcut: "greeting", message: "Hello! Thanks for reaching out. How can I help you today?" },
                  { shortcut: "hours", message: "Our business hours are Mon–Sat, 9 AM to 6 PM IST." },
                ].map((reply) => (
                  <div
                    key={reply.shortcut}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <p className="font-mono text-sm font-medium text-awaaz-primary">
                      /{reply.shortcut}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{reply.message}</p>
                  </div>
                ))}
                <button
                  type="button"
                  className="rounded-lg border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:border-awaaz-primary hover:text-awaaz-primary"
                >
                  + Add Quick Reply
                </button>
              </div>
            )}

            {activeTab === "Notifications" && (
              <div className="space-y-4">
                {["New message alerts", "Campaign completion", "Template approval updates"].map(
                  (item) => (
                    <label
                      key={item}
                      className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
                    >
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                      <input type="checkbox" defaultChecked className="rounded text-awaaz-primary" />
                    </label>
                  )
                )}
              </div>
            )}

            {activeTab === "Billing" && (
              <div className="space-y-4">
                <div className="rounded-lg bg-emerald-50 p-4">
                  <p className="text-sm text-emerald-800">Current balance</p>
                  <p className="text-2xl font-bold text-emerald-900">₹1,240 credits</p>
                  <p className="mt-1 text-xs text-emerald-700">₹0.20 per conversation</p>
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-awaaz-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
                >
                  Add Credits
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
