import { templateExamples, templateIndustries } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Plus } from "lucide-react";

export default function TemplatesPage() {
  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="shrink-0 border-b border-border bg-white px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <PageHeader
          title="Templates"
          description="Pre-approved WhatsApp message templates"
          actions={
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              Create template
            </Button>
          }
        />
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {["Example templates", "All", "Pending", "Approved", "Rejected"].map(
            (tab, i) => (
              <button
                key={tab}
                type="button"
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors sm:px-4 ${
                  i === 0
                    ? "bg-awaaz-primary text-white shadow-sm"
                    : "border border-border text-muted hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        <aside className="shrink-0 border-b border-border bg-white lg:w-56 lg:border-b-0 lg:border-r">
          <div className="overflow-x-auto p-3 lg:overflow-visible lg:p-5">
            <h3 className="mb-2 hidden text-xs font-bold uppercase tracking-wider text-muted lg:block">
              Filters
            </h3>
            <div className="flex gap-2 lg:flex-col lg:space-y-1">
              {["Trending", "General", "Top rated"].map((cat, i) => (
                <button
                  key={cat}
                  type="button"
                  className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm font-medium lg:w-full ${
                    i === 0
                      ? "bg-orange-50 text-orange-800"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="mt-3 hidden space-y-1 lg:block">
              {templateIndustries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-slate-50"
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {templateExamples.map((tpl) => (
              <Card key={tpl.id} hover className="overflow-hidden">
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50 text-4xl sm:h-40 sm:text-5xl">
                  {tpl.image}
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mx-auto max-w-[240px] rounded-2xl rounded-tl-md bg-[#d9fdd3] p-3 shadow-sm ring-1 ring-black/5 sm:p-4">
                    <p className="whitespace-pre-line text-xs leading-relaxed text-slate-800">
                      {tpl.body}
                    </p>
                    <button
                      type="button"
                      className="mt-3 w-full rounded-lg border border-sky-400 py-2 text-xs font-semibold text-sky-600"
                    >
                      {tpl.button}
                    </button>
                  </div>
                  <p className="mt-4 text-center text-sm font-semibold text-slate-800">
                    {tpl.title}
                  </p>
                  <Button className="mt-4 w-full" size="sm">
                    Edit & use
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
