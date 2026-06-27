import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { Plus } from "lucide-react";

const tags = [
  { name: "VIP", color: "bg-purple-100 text-purple-700", count: 124 },
  { name: "Support", color: "bg-blue-100 text-blue-700", count: 89 },
  { name: "Sales", color: "bg-emerald-100 text-emerald-700", count: 56 },
  { name: "Lead", color: "bg-amber-100 text-amber-700", count: 203 },
  { name: "Hot", color: "bg-red-100 text-red-700", count: 34 },
  { name: "Billing", color: "bg-slate-100 text-slate-700", count: 45 },
];

export default function TagsPage() {
  return (
    <>
      <Header title="Tags" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Organize contacts with labels for segmentation and routing.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Create Tag
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map((tag) => (
            <div
              key={tag.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${tag.color}`}>
                  {tag.name}
                </span>
              </div>
              <Badge>{tag.count} contacts</Badge>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
