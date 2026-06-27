import Link from "next/link";
import { Mic2, MessageCircle } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div className="hidden w-1/2 flex-col justify-between bg-sidebar p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-awaaz-primary">
            <Mic2 className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold">Awaaz</span>
        </div>

        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Reach customers instantly.
            <br />
            Close deals faster.
          </h2>
          <p className="mt-4 max-w-md text-slate-300">
            Manage WhatsApp conversations, run broadcast campaigns, and automate
            replies — all from one unified dashboard.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { label: "Conversations", value: "2,847" },
              { label: "Delivery Rate", value: "98.4%" },
              { label: "Team Members", value: "12" },
              { label: "Campaigns Sent", value: "156" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-slate-500">
          © 2026 Awaaz. Official WhatsApp Business API Platform.
        </p>
      </div>

      {/* Right panel - login form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-page px-6 py-12">
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-awaaz-primary">
            <Mic2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900">Awaaz</span>
        </div>

        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-awaaz-primary/10">
                <MessageCircle className="h-7 w-7 text-awaaz-primary" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
              <p className="mt-1 text-sm text-slate-500">Vendor Admin Section</p>
            </div>

            <form className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  defaultValue="admin@awaaz.io"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-awaaz-primary focus:ring-2 focus:ring-awaaz-primary/20"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  defaultValue="••••••••"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-awaaz-primary focus:ring-2 focus:ring-awaaz-primary/20"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-slate-300 text-awaaz-primary"
                  />
                  Remember me
                </label>
                <a href="#" className="font-medium text-awaaz-primary hover:underline">
                  Forgot password?
                </a>
              </div>

              <Link
                href="/dashboard"
                className="flex w-full items-center justify-center rounded-lg bg-awaaz-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-awaaz-primary-dark"
              >
                Sign In
              </Link>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <a href="#" className="font-medium text-awaaz-primary hover:underline">
                Sign up free
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
