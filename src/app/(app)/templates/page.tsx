import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { templates } from "@/lib/mock-data";
import { Plus } from "lucide-react";

function statusVariant(status: string) {
  if (status === "Approved") return "success";
  if (status === "Pending") return "warning";
  return "default";
}

export default function TemplatesPage() {
  return (
    <>
      <Header title="Templates" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Manage WhatsApp message templates for marketing and utility messages.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
          >
            <Plus className="h-4 w-4" />
            Create Template
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-3 font-medium text-slate-600">Name</th>
                <th className="px-6 py-3 font-medium text-slate-600">Category</th>
                <th className="px-6 py-3 font-medium text-slate-600">Language</th>
                <th className="px-6 py-3 font-medium text-slate-600">Status</th>
                <th className="px-6 py-3 font-medium text-slate-600">Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {templates.map((template) => (
                <tr key={template.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-sm font-medium text-slate-900">
                    {template.name}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={template.category === "Marketing" ? "warning" : "info"}>
                      {template.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{template.language}</td>
                  <td className="px-6 py-4">
                    <Badge variant={statusVariant(template.status)}>{template.status}</Badge>
                  </td>
                  <td className="max-w-xs truncate px-6 py-4 text-slate-500">{template.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
