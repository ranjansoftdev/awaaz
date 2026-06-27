import { businessProfile, credits } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  ArrowUpRight,
  ChevronDown,
  Coins,
  ExternalLink,
  Gift,
  MessageCircle,
  Monitor,
  Pencil,
  Star,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

const quickStats = [
  { label: "Active Chats", value: "24", icon: MessageCircle, trend: "+12%" },
  { label: "Contacts", value: "698", icon: Users, trend: "+3%" },
  { label: "Campaigns", value: "1", icon: Zap, trend: "Live" },
  { label: "Credits", value: "6.9K", icon: Coins, trend: "Healthy" },
];

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Dashboard"
        description="Overview of your WhatsApp Business performance"
        actions={
          <Link href="/chat">
            <Button>Open Live Chat</Button>
          </Link>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} hover className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-awaaz-primary/10">
                  <Icon className="h-5 w-5 text-awaaz-primary" />
                </div>
                <span className="text-xs font-medium text-emerald-600">{stat.trend}</span>
              </div>
              <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="flex flex-col gap-4 bg-gradient-to-r from-amber-50 via-white to-white p-4 sm:flex-row sm:items-center sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100">
                <Star className="h-6 w-6 text-amber-600" />
              </div>
              <div className="flex-1">
                <h2 className="font-semibold text-slate-900">
                  Share your experience on Trustpilot
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Help other businesses discover Awaaz with an honest review.
                </p>
              </div>
              <Button variant="secondary" className="w-full shrink-0 sm:w-auto">
                Leave a review
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Monitor,
                title: "Training Session",
                desc: "Book a free onboarding call with our success team.",
                cta: "Schedule call",
                href: "#",
              },
              {
                icon: Coins,
                title: "Invite & Earn",
                desc: "Refer businesses and earn conversation credits.",
                cta: "Get referral link",
                href: "/invite-earn",
              },
              {
                icon: Gift,
                title: "Earn Credits",
                desc: "Complete tasks like reviews to unlock free messages.",
                cta: "View rewards",
                href: "#",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} hover>
                  <CardBody className="flex h-full flex-col">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                      <Icon className="h-5 w-5 text-awaaz-primary" />
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-awaaz-primary hover:underline"
                    >
                      {item.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <CardBody>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-orange-50 text-xl">
                    🏪
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{businessProfile.name}</h3>
                    <StatusPill variant="success" className="mt-1.5">
                      Display name approved
                    </StatusPill>
                  </div>
                </div>
                <button
                  type="button"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-muted">Phone</dt>
                  <dd className="font-medium text-slate-800">{businessProfile.phone}</dd>
                </div>
                <div>
                  <dt className="text-muted">Category</dt>
                  <dd className="font-medium text-slate-800">{businessProfile.category}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                {["business address", "email address", "website"].map((field) => (
                  <button
                    key={field}
                    type="button"
                    className="text-left text-sm font-medium text-awaaz-primary hover:underline"
                  >
                    + Add {field}
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-awaaz-primary to-awaaz-primary-dark px-6 py-5 text-white">
              <p className="text-sm font-medium text-white/80">Conversation credits</p>
              <p className="mt-2 text-3xl font-bold tracking-tight">
                {credits.balance.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-white/70">
                {credits.currency}
                {credits.ratePerCredit} per credit
              </p>
            </div>
            <CardBody className="pt-4">
              <Button className="w-full">Recharge credits</Button>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                Platform fees apply per conversation. Meta API charges are billed separately.
              </p>
            </CardBody>
          </Card>

          <Card>
            <button
              type="button"
              className="flex w-full items-center justify-between p-5 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                  <MessageCircle className="h-5 w-5 text-whatsapp" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">WhatsApp Link & QR</p>
                  <p className="text-xs text-muted">Shareable links and QR codes</p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
          </Card>
        </div>
      </div>
    </main>
  );
}
