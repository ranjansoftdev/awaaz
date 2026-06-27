import { Gift } from "lucide-react";

export default function InviteEarnPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <Gift className="mx-auto h-16 w-16 text-awaaz-primary" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Invite & Earn</h1>
        <p className="mt-2 text-slate-500">
          Refer businesses to Awaaz and earn free conversation credits for each signup.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-2xl font-bold text-slate-900">₹0</p>
            <p className="text-sm text-slate-500">Earned</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-2xl font-bold text-slate-900">0</p>
            <p className="text-sm text-slate-500">Signups</p>
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 font-mono text-sm text-slate-600">
          https://awaaz.io/ref/your-code
        </div>
        <button
          type="button"
          className="mt-6 rounded-lg bg-awaaz-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-awaaz-primary-dark"
        >
          Copy Referral Link
        </button>
      </div>
    </main>
  );
}
