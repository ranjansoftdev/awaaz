import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { campaigns } from "@/lib/mock-data";
import { Calendar, Plus } from "lucide-react";

function statusVariant(status: string) {
  if (status === "Completed") return "success";
  if (status === "Running") return "info";
  return "warning";
}

export default function CampaignsPage() {
  return (
    <>
      <Header title="Campaigns" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {["All", "Running", "Scheduled", "Completed"].map((tab, i) => (
              <button
                key={tab}
                type="button"
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  i === 0
                    ? "bg-awaaz-primary text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Create Campaign
          </button>
        </div>

        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-slate-900">{campaign.name}</h3>
                    <Badge variant={statusVariant(campaign.status)}>{campaign.status}</Badge>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {campaign.date}
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  View Report
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Sent", value: campaign.sent },
                  { label: "Delivered", value: campaign.delivered },
                  { label: "Read", value: campaign.read },
                  { label: "Replied", value: campaign.replied },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-lg font-semibold text-slate-900">
                      {metric.value.toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
