import { SettingsShell } from "@/components/layout/SettingsShell";

export default function TagsSettingsPage() {
  return (
    <SettingsShell title="Tags">
      <div className="flex flex-wrap gap-2">
        {["VIP", "Lead", "Support", "Billing", "Hot"].map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-awaaz-primary/10 px-4 py-1.5 text-sm font-medium text-awaaz-primary"
          >
            {tag}
          </span>
        ))}
        <button
          type="button"
          className="rounded-full border border-dashed border-slate-300 px-4 py-1.5 text-sm text-slate-600"
        >
          + Add Tag
        </button>
      </div>
    </SettingsShell>
  );
}
