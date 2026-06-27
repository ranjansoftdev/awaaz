import { teamRoles } from "@/lib/mock-data";
import { Plus, Shield } from "lucide-react";

export default function RolePage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Manage roles and permissions for your team members.
        </p>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-awaaz-primary px-4 py-2 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
        >
          <Plus className="h-4 w-4" />
          Add Role
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="awaaz-table w-full text-left text-sm">
          <thead>
            <tr>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Members</th>
              <th className="px-4 py-3">Permissions</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {teamRoles.map((role) => (
              <tr key={role.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 font-medium text-slate-900">
                    <Shield className="h-4 w-4 text-awaaz-primary" />
                    {role.name}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600">{role.members}</td>
                <td className="px-4 py-3 text-slate-600">{role.permissions}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="text-sm font-medium text-awaaz-primary hover:underline"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
