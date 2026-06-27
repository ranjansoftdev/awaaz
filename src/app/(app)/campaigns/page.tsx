import { campaigns } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { Megaphone, Plus, RefreshCw } from "lucide-react";

export default function CampaignsPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Campaigns"
        description="Broadcast WhatsApp messages to your contact lists"
        actions={
          <>
            <Button variant="secondary">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button>
              <Plus className="h-4 w-4" />
              Create campaign
            </Button>
          </>
        }
      />

      <div className="mb-4 flex gap-4 overflow-x-auto border-b border-border">
        <button
          type="button"
          className="shrink-0 border-b-2 border-awaaz-primary pb-3 text-sm font-semibold text-awaaz-primary"
        >
          All campaigns
        </button>
        <button
          type="button"
          className="shrink-0 pb-3 text-sm font-medium text-muted hover:text-slate-700"
        >
          Shopify campaigns
        </button>
      </div>

      <Card className="mb-6 flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-awaaz-primary/10">
          <Megaphone className="h-5 w-5 text-awaaz-primary" />
        </div>
        <div>
          <p className="text-sm text-muted">Total campaigns</p>
          <p className="text-2xl font-bold text-slate-900">{campaigns.length}</p>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="awaaz-table">
            <thead>
              <tr>
                <th>Campaign name</th>
                <th>Template</th>
                <th>Created</th>
                <th>Scheduled</th>
                <th>Audience</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.id}>
                  <td className="font-semibold text-awaaz-primary">{c.name}</td>
                  <td className="max-w-[200px] truncate font-mono text-xs text-muted">
                    {c.templateName}
                  </td>
                  <td className="text-muted">{c.createdDate}</td>
                  <td className="text-muted">{c.scheduledDate}</td>
                  <td className="font-medium text-slate-800">{c.totalAudience}</td>
                  <td>
                    <StatusPill variant="success">{c.status}</StatusPill>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="text-sm font-semibold text-awaaz-primary hover:underline"
                    >
                      Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border px-4 py-3 text-right text-sm text-muted">
          1–1 of 1
        </div>
      </Card>
    </main>
  );
}
