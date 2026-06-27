import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { integrations } from "@/lib/mock-data";

export default function IntegrationsPage() {
  return (
    <>
      <Header title="Integrations" />
      <main className="flex-1 overflow-y-auto p-6">
        <p className="mb-6 text-sm text-slate-500">
          Connect Awaaz to the tools you already use — e-commerce, payments, and automation.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <div
              key={integration.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{integration.icon}</span>
                <Badge variant={integration.connected ? "success" : "default"}>
                  {integration.connected ? "Connected" : "Not connected"}
                </Badge>
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{integration.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{integration.description}</p>
              <button
                type="button"
                className={`mt-4 w-full rounded-lg py-2 text-sm font-medium ${
                  integration.connected
                    ? "border border-slate-200 text-slate-700 hover:bg-slate-50"
                    : "bg-awaaz-primary text-white hover:bg-awaaz-primary-dark"
                }`}
              >
                {integration.connected ? "Manage" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
