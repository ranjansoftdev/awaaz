import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { Bot, Plus } from "lucide-react";

export default function ChatbotPage() {
  return (
    <>
      <Header title="AI Chatbot" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Build no-code chatbot flows to qualify leads and answer FAQs automatically.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Create Flow
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-awaaz-primary/10">
                <Bot className="h-6 w-6 text-awaaz-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Lead Qualification Bot</h3>
                <Badge variant="success">Active</Badge>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Asks visitors about budget, timeline, and requirements before routing to sales.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Edit Flow
              </button>
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Analytics
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-12">
            <Bot className="h-12 w-12 text-slate-300" />
            <p className="mt-4 font-medium text-slate-600">Create your next chatbot flow</p>
            <p className="mt-1 text-sm text-slate-400">Drag-and-drop visual builder</p>
          </div>
        </div>
      </main>
    </>
  );
}
