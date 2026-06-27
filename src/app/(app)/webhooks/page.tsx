import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { Copy, Key, Webhook } from "lucide-react";

export default function WebhooksPage() {
  return (
    <>
      <Header title="Webhooks & API" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Key className="h-5 w-5 text-awaaz-primary" />
              <h2 className="font-semibold text-slate-900">API Key</h2>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Use this key to authenticate API requests to Awaaz.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <code className="flex-1 rounded-lg bg-slate-100 px-4 py-2.5 font-mono text-sm text-slate-700">
                awaaz_sk_live_••••••••••••••••
              </code>
              <button
                type="button"
                className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                aria-label="Copy API key"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              className="mt-4 text-sm font-medium text-awaaz-primary hover:underline"
            >
              Regenerate key
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Webhook className="h-5 w-5 text-awaaz-primary" />
                <h2 className="font-semibold text-slate-900">Webhook Endpoints</h2>
              </div>
              <button
                type="button"
                className="rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
              >
                Add Endpoint
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm text-slate-700">
                  https://api.myapp.com/webhooks/awaaz
                </p>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Events: message.received, message.delivered, campaign.completed
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="font-medium text-slate-900">API Documentation</h3>
            <p className="mt-1 text-sm text-slate-500">
              Explore endpoints for sending messages, managing contacts, and triggering campaigns.
            </p>
            <a
              href="#"
              className="mt-3 inline-block text-sm font-medium text-awaaz-primary hover:underline"
            >
              View API docs →
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
