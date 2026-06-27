"use client";

import { chatMessages, conversations } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Download,
  Filter,
  MoreVertical,
  Paperclip,
  Search,
  Send,
  Smile,
} from "lucide-react";
import { useState } from "react";

type Tab = "all" | "unread" | "replied";

export function ChatInbox() {
  const [selectedId, setSelectedId] = useState("1");
  const [tab, setTab] = useState<Tab>("all");
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const selected = conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const filtered = conversations.filter((c) => {
    if (tab === "unread") return c.unread > 0;
    if (tab === "replied") return c.unread === 0;
    return true;
  });

  function openThread(id: string) {
    setSelectedId(id);
    setMobileShowThread(true);
  }

  return (
    <div className="flex h-full min-h-0 flex-1 overflow-hidden bg-white">
      {/* Conversation list — full width on mobile when thread hidden */}
      <div
        className={cn(
          "flex min-h-0 w-full flex-col border-r border-border bg-slate-50/50 md:w-72 lg:w-[340px]",
          mobileShowThread ? "hidden md:flex" : "flex"
        )}
      >
        <div className="border-b border-border bg-white p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search chats..."
                className="awaaz-input pl-9"
              />
            </div>
            <button
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-slate-500 hover:bg-slate-50"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                ["all", "All"],
                ["unread", "Unread"],
                ["replied", "Replied"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "flex-1 rounded-md py-1.5 text-xs font-semibold transition-all",
                  tab === key
                    ? "bg-white text-awaaz-primary shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filtered.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => openThread(conv.id)}
              className={cn(
                "flex w-full items-start gap-3 border-b border-border/60 px-3 py-3 text-left transition-colors sm:px-4 sm:py-3.5",
                selectedId === conv.id
                  ? "border-l-[3px] border-l-awaaz-primary bg-white shadow-sm"
                  : "border-l-[3px] border-l-transparent hover:bg-white/80"
              )}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-awaaz-primary/20 to-awaaz-primary/5 text-sm font-bold text-awaaz-primary-dark sm:h-11 sm:w-11">
                {conv.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-semibold text-slate-900">{conv.name}</p>
                  <span className="shrink-0 text-[10px] font-medium text-muted">
                    {conv.time}
                  </span>
                </div>
                <p className="truncate text-xs text-muted">{conv.phone}</p>
                <p className="mt-1 truncate text-sm text-slate-600">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-whatsapp px-1.5 text-[10px] font-bold text-white">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Thread — full width on mobile when open */}
      <div
        className={cn(
          "flex min-h-0 min-w-0 flex-1 flex-col bg-white",
          mobileShowThread ? "flex" : "hidden md:flex"
        )}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileShowThread(false)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
              aria-label="Back to conversations"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900">{selected.name}</p>
              <p className="truncate text-xs text-muted">{selected.phone}</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" className="shrink-0">
            <span className="hidden sm:inline">View profile</span>
            <span className="sm:hidden">Profile</span>
          </Button>
        </div>

        <div
          className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5"
          style={{
            backgroundColor: "#e8efe9",
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c8d9cb' fill-opacity='0.35'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        >
          <div className="mb-4 flex justify-center sm:mb-5">
            <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm sm:px-4">
              June 22, 2026
            </span>
          </div>
          <div className="mx-auto max-w-2xl space-y-3">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.sender === "agent" ? "justify-end" : "justify-start"
                )}
              >
                {msg.type === "image" ? (
                  <div className="max-w-[min(280px,85vw)] overflow-hidden rounded-2xl rounded-tl-md bg-white shadow-md ring-1 ring-black/5">
                    <div className="flex h-32 items-center justify-center bg-slate-100 sm:h-36">
                      <Download className="h-8 w-8 text-slate-400" />
                    </div>
                    <p className="px-3 py-2 text-center text-xs font-medium text-awaaz-primary">
                      {msg.imageLabel}
                    </p>
                    <p className="px-3 pb-2 text-right text-[10px] text-muted">{msg.time}</p>
                  </div>
                ) : (
                  <div
                    className={cn(
                      "max-w-[min(85%,320px)] rounded-2xl px-3.5 py-2.5 shadow-sm sm:max-w-[75%] sm:px-4",
                      msg.sender === "agent"
                        ? "rounded-tr-md bg-white ring-1 ring-black/5"
                        : "rounded-tl-md bg-[#d9fdd3]"
                    )}
                  >
                    <p className="text-sm leading-relaxed text-slate-800">{msg.text}</p>
                    <p className="mt-1 text-right text-[10px] text-muted">
                      {msg.time}
                      {msg.sender === "agent" && " · Read"}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border bg-slate-50 px-3 py-3 sm:px-5 sm:py-4">
          <div className="mb-2 flex justify-center sm:mb-3">
            <StatusPill variant="warning" className="text-center text-[11px] sm:text-xs">
              <span className="hidden sm:inline">24hr window expired — send a template</span>
              <span className="sm:hidden">Window expired — use template</span>
            </StatusPill>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              className="hidden rounded-xl p-2.5 text-slate-400 hover:bg-white sm:block"
            >
              <Paperclip className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="hidden rounded-xl p-2.5 text-slate-400 hover:bg-white sm:block"
            >
              <Smile className="h-5 w-5" />
            </button>
            <div className="flex-1" />
            <Button size="sm" className="sm:h-10 sm:px-4">
              <Send className="h-4 w-4" />
              <span className="hidden min-[400px]:inline">Send template</span>
              <span className="min-[400px]:hidden">Send</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
