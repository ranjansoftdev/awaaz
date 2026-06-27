import { SettingsShell } from "@/components/layout/SettingsShell";

export default function QuickReplySettingsPage() {
  return (
    <SettingsShell title="Quick Reply">
      <div className="space-y-3">
        {[
          { shortcut: "greeting", message: "Hello! How can I help you today?" },
          { shortcut: "hours", message: "We're open Mon–Sat, 9 AM to 6 PM." },
        ].map((reply) => (
          <div key={reply.shortcut} className="rounded-lg border border-slate-200 p-4">
            <p className="font-mono text-sm font-medium text-awaaz-primary">
              /{reply.shortcut}
            </p>
            <p className="mt-1 text-sm text-slate-600">{reply.message}</p>
          </div>
        ))}
        <button
          type="button"
          className="rounded-lg border border-dashed border-slate-300 px-4 py-2 text-sm text-slate-600"
        >
          + Add Quick Reply
        </button>
      </div>
    </SettingsShell>
  );
}
