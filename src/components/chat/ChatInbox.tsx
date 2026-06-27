"use client";

import { conversations, chatMessages } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import {
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
} from "lucide-react";
import { useState } from "react";

export function ChatInbox() {
  const [selectedId, setSelectedId] = useState("1");
  const selected = conversations.find((c) => c.id === selectedId) ?? conversations[0];

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Conversation list */}
      <div className="flex w-80 shrink-0 flex-col border-r border-slate-200">
        <div className="border-b border-slate-200 p-4">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="search"
              placeholder="Search conversations..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
          <div className="mt-3 flex gap-2">
            {["All", "Unread", "Assigned"].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  filter === "All"
                    ? "bg-awaaz-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => setSelectedId(conv.id)}
              className={`flex w-full items-start gap-3 border-b border-slate-100 p-4 text-left transition-colors hover:bg-slate-50 ${
                selectedId === conv.id ? "bg-blue-50" : ""
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/10 text-sm font-semibold text-whatsapp">
                {conv.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-medium text-slate-900">{conv.name}</p>
                  <span className="shrink-0 text-[11px] text-slate-400">{conv.time}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-slate-500">{conv.lastMessage}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Badge variant="info">{conv.tag}</Badge>
                  {conv.unread > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-whatsapp px-1.5 text-[10px] font-bold text-white">
                      {conv.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat thread */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp/10 text-sm font-semibold text-whatsapp">
              {selected.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium text-slate-900">{selected.name}</p>
              <p className="text-xs text-slate-500">{selected.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Phone className="h-4 w-4" />
            </button>
            <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#e5ddd5] p-5">
          <div className="space-y-3">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "agent" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-3 py-2 shadow-sm ${
                    msg.sender === "agent"
                      ? "rounded-tr-none bg-[#dcf8c6]"
                      : "rounded-tl-none bg-white"
                  }`}
                >
                  <p className="text-sm text-slate-800">{msg.text}</p>
                  <p className="mt-1 text-right text-[10px] text-slate-500">{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white p-4">
          <div className="flex items-end gap-2">
            <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Smile className="h-5 w-5" />
            </button>
            <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Paperclip className="h-5 w-5" />
            </button>
            <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
              <input
                type="text"
                placeholder="Type a message... (use / for quick replies)"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-awaaz-primary text-white hover:bg-awaaz-primary-dark"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Customer panel */}
      <div className="hidden w-72 shrink-0 flex-col border-l border-slate-200 xl:flex">
        <div className="border-b border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-900">Customer Details</p>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp/10 text-xl font-semibold text-whatsapp">
              {selected.name.charAt(0)}
            </div>
            <p className="mt-3 font-medium text-slate-900">{selected.name}</p>
            <p className="text-sm text-slate-500">{selected.phone}</p>
          </div>

          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-slate-500">Assigned to</dt>
              <dd className="mt-0.5 font-medium text-slate-900">{selected.assigned}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Tag</dt>
              <dd className="mt-1">
                <Badge variant="info">{selected.tag}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Last order</dt>
              <dd className="mt-0.5 font-medium text-slate-900">#4521 — ₹2,499</dd>
            </div>
            <div>
              <dt className="text-slate-500">Total orders</dt>
              <dd className="mt-0.5 font-medium text-slate-900">7</dd>
            </div>
          </dl>

          <div className="mt-6 space-y-2">
            <button
              type="button"
              className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View full profile
            </button>
            <button
              type="button"
              className="w-full rounded-lg bg-awaaz-primary py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
            >
              Assign to agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
