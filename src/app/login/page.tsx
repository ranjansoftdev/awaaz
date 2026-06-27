import Link from "next/link";
import { Button } from "@/components/ui/Button";
import {
  MessageCircle,
  Mic2,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";

const features = [
  { icon: MessageCircle, text: "Unified live chat inbox" },
  { icon: Zap, text: "Campaigns & templates" },
  { icon: Shield, text: "Enterprise-grade reliability" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-[48%] flex-col justify-between overflow-hidden p-12 text-white lg:flex">
        <div className="awaaz-gradient-hero absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.25),transparent_50%)]" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm">
            <Mic2 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tight">Awaaz</span>
            <p className="text-xs font-medium text-white/60">WhatsApp Business Platform</p>
          </div>
        </div>

        <div className="relative max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium ring-1 ring-white/20">
            <Sparkles className="h-3.5 w-3.5 text-awaaz-accent" />
            Built for growing businesses
          </div>
          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight">
            Run WhatsApp commerce & support from one place
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Live chat, contacts, templates, campaigns, and billing — designed for
            teams that move fast.
          </p>
          <ul className="mt-8 space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/40">© 2026 Awaaz. All rights reserved.</p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center bg-page px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-awaaz-primary text-white">
            <Mic2 className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-slate-900">Awaaz</span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-[var(--shadow-card-hover)] sm:p-8">
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-muted">Sign in to your business console</p>
            </div>

            <form className="space-y-5">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  defaultValue="admin@awaaz.io"
                  className="awaaz-input"
                />
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <a href="#" className="text-xs font-medium text-awaaz-primary hover:underline">
                    Forgot?
                  </a>
                </div>
                <input
                  id="password"
                  type="password"
                  defaultValue="••••••••"
                  className="awaaz-input"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" defaultChecked className="rounded border-border" />
                Keep me signed in
              </label>
              <Link href="/dashboard" className="block">
                <Button className="w-full" size="lg">
                  Sign in
                </Button>
              </Link>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
              New to Awaaz?{" "}
              <a href="#" className="font-semibold text-awaaz-primary hover:underline">
                Start free trial
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
