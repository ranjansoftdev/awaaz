import { SettingsShell } from "@/components/layout/SettingsShell";

export default function WelcomeSettingsPage() {
  return (
    <SettingsShell title="Welcome Message">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Welcome message for new contacts
        </label>
        <textarea
          rows={4}
          defaultValue="Hello! Welcome to our store. How can we help you today?"
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
        />
        <button
          type="button"
          className="mt-4 rounded-lg bg-awaaz-primary px-5 py-2 text-sm font-medium text-white"
        >
          Save
        </button>
      </div>
    </SettingsShell>
  );
}
