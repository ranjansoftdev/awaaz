import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { Plus, Zap } from "lucide-react";

const rules = [
  {
    name: "Business Hours Away",
    trigger: "Outside 9 AM – 6 PM",
    response: "Thanks for your message! We're currently away and will reply during business hours.",
    status: "Active",
  },
  {
    name: "Pricing Inquiry",
    trigger: "Keyword: pricing, price, cost",
    response: "Our plans start at ₹0.20/conversation. Visit awaaz.io/pricing for details.",
    status: "Active",
  },
  {
    name: "Order Status",
    trigger: "Keyword: order, tracking",
    response: "Please share your order ID and we'll check the status right away.",
    status: "Paused",
  },
];

export default function AutoReplyPage() {
  return (
    <>
      <Header title="Auto Reply" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Set keyword rules, away messages, and fixed replies for automated responses.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Add Rule
          </button>
        </div>

        <div className="space-y-4">
          {rules.map((rule) => (
            <div
              key={rule.name}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50">
                    <Zap className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{rule.name}</h3>
                      <Badge variant={rule.status === "Active" ? "success" : "warning"}>
                        {rule.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      <span className="font-medium">Trigger:</span> {rule.trigger}
                    </p>
                    <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      {rule.response}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
