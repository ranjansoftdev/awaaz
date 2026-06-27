"use client";

import { SettingsShell } from "@/components/layout/SettingsShell";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { Code, Copy, Send } from "lucide-react";

export default function SettingsPage() {
  return (
    <SettingsShell title="API Key">
      <Card className="mb-5 border-emerald-200 bg-emerald-50/50">
        <CardBody className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <span className="font-semibold text-slate-900">Free plan</span>
            <StatusPill variant="success" className="ml-2">
              Active
            </StatusPill>
          </div>
          <Button size="sm">Upgrade plan</Button>
        </CardBody>
      </Card>

      <Card className="mb-5">
        <CardBody>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900">
              <Code className="h-5 w-5 text-awaaz-primary" />
              API key
            </h3>
            <Button variant="secondary" size="sm" className="w-full sm:w-auto">
              <Copy className="h-4 w-4" />
              Copy key
            </Button>
          </div>
          <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 font-mono text-sm text-slate-600 ring-1 ring-border">
            awaaz_live_••••••••••••••••••••••••••••
          </p>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h3 className="font-semibold text-slate-900">Configure message</h3>
          <p className="mt-1 text-sm text-muted">
            Select a template and send a test message to WhatsApp.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <select className="awaaz-input">
                <option>Choose a template...</option>
              </select>
              <input className="awaaz-input" placeholder="Recipient name" />
              <input className="awaaz-input" placeholder="WhatsApp number *" />
              <Button>
                <Send className="h-4 w-4" />
                Send message
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-white shadow-xl">
                <div className="bg-awaaz-primary px-4 py-3 text-center text-sm font-medium text-white">
                  WhatsApp · 02:28 PM
                </div>
                <div className="flex h-64 flex-col items-center justify-center bg-chat-bg p-4 text-center text-sm text-muted">
                  Template preview appears here
                </div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </SettingsShell>
  );
}
