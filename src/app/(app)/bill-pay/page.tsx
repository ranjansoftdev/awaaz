import { billingPlans, credits } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { CreditCard, Plus } from "lucide-react";

export default function BillPayPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Billing & payments"
        description="Manage your plan, credits, and invoices"
        actions={
          <>
            <Button variant="secondary">Check Meta bill</Button>
            <Button>
              <Plus className="h-4 w-4" />
              Recharge credits
            </Button>
          </>
        }
      />

      <Card className="mb-8">
        <CardBody>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted">Current plan</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xl font-bold text-slate-900">Starter</span>
                <StatusPill variant="success">Active</StatusPill>
              </div>
              <p className="mt-1 text-xs text-muted">Started 10 May 2024</p>
            </div>
            <div>
              <p className="text-sm text-muted">Credit balance</p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {credits.balance.toLocaleString()}
              </p>
              <p className="text-xs text-muted">Credits available</p>
            </div>
            <div>
              <p className="text-sm text-muted">Rate</p>
              <p className="mt-1 text-lg font-semibold text-slate-800">
                {credits.currency}
                {credits.ratePerCredit} / credit
              </p>
              <p className="text-xs text-muted">Meta API charges vary</p>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-white p-1">
          {["Choose plan", "Recharge history", "Invoices", "Plan history"].map(
            (tab, i) => (
              <button
                key={tab}
                type="button"
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium capitalize sm:px-4 sm:text-sm ${
                  i === 0
                    ? "bg-awaaz-primary text-white shadow-sm"
                    : "text-muted hover:text-slate-700"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
        <div className="flex w-full overflow-x-auto rounded-xl border border-border bg-white p-1 sm:w-auto">
          {["Monthly", "Quarterly", "Yearly"].map((period, i) => (
            <button
              key={period}
              type="button"
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium sm:px-4 sm:text-sm ${
                i === 2
                  ? "bg-slate-900 text-white"
                  : "text-muted hover:text-slate-700"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {billingPlans.map((plan) => (
          <Card
            key={plan.id}
            className={plan.current ? "ring-2 ring-awaaz-primary" : ""}
            hover
          >
            <CardBody className="flex h-full flex-col">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-awaaz-primary" />
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
              </div>
              <p className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
                {plan.price}
                <span className="text-base font-normal text-muted">{plan.period}</span>
              </p>
              <p className="mt-2 font-medium text-slate-700">{plan.subtitle}</p>
              <p className="mt-1 text-sm text-muted">{plan.note}</p>
              <div className="flex-1" />
              <Button
                variant={plan.current ? "secondary" : "primary"}
                className="mt-6 w-full"
                disabled={plan.current}
              >
                {plan.cta}
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </main>
  );
}
