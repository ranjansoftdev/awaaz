import { integrations } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";

export default function IntegrationsPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Integrations"
        description="Connect e-commerce, payments, and automation tools"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.id} hover>
            <CardBody>
              <div className="flex items-start justify-between">
                <span className="text-3xl">{integration.icon}</span>
                <StatusPill variant={integration.connected ? "success" : "neutral"}>
                  {integration.connected ? "Connected" : "Available"}
                </StatusPill>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {integration.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {integration.description}
              </p>
              <Button
                variant={integration.connected ? "secondary" : "primary"}
                className="mt-5 w-full"
                size="sm"
              >
                {integration.connected ? "Manage" : "Connect"}
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </main>
  );
}
