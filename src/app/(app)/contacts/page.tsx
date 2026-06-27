import { contacts } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Download,
  Filter,
  Plus,
  Search,
  Send,
  Tag,
  Trash2,
  Upload,
} from "lucide-react";

export default function ContactsPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Contacts"
        description="698 customers · manage, segment, and message your audience"
        actions={
          <>
            <Button variant="secondary">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="h-4 w-4" />
              Add customer
            </Button>
          </>
        }
      />

      <Card className="mb-4 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border p-3 sm:flex-row sm:items-center sm:p-4">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Search customers..."
              className="awaaz-input pl-9"
            />
          </div>
          <Button variant="secondary" size="sm">
            <Filter className="h-4 w-4" />
            Filter tags
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto border-b border-border bg-slate-50/80 px-3 py-3 sm:px-4">
          {[
            { label: "Broadcast 0", icon: Send },
            { label: "Manage tags", icon: Tag },
            { label: "Direct message", icon: Send },
            { label: "Delete 0", icon: Trash2 },
            { label: "Import", icon: Upload },
          ].map(({ label, icon: Icon }) => (
            <Button key={label} variant="secondary" size="sm" className="shrink-0">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="awaaz-table">
            <thead>
              <tr>
                <th>Select</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Tags</th>
                <th>Unsubscribe</th>
                <th>Notes</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id}>
                  <td>
                    <input type="checkbox" className="rounded border-border" />
                  </td>
                  <td className="font-semibold text-slate-900">{contact.name}</td>
                  <td className="font-mono text-sm text-slate-600">{contact.mobile}</td>
                  <td className="text-muted">{contact.email}</td>
                  <td className="text-muted">{contact.tags}</td>
                  <td className="text-muted">{contact.unsubscribe}</td>
                  <td className="text-muted">{contact.notes}</td>
                  <td className="text-muted">{contact.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm text-muted">
          <span>Rows per page: 25</span>
          <div className="flex items-center gap-2">
            <span>1–25 of 698</span>
            <div className="flex gap-1">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`min-w-8 rounded-lg px-2 py-1 text-sm font-medium ${
                    page === 1
                      ? "bg-awaaz-primary text-white"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {page}
                </button>
              ))}
              <span className="px-1">…</span>
              <button type="button" className="min-w-8 rounded-lg px-2 py-1 hover:bg-slate-100">
                28
              </button>
            </div>
          </div>
        </div>
      </Card>
    </main>
  );
}
