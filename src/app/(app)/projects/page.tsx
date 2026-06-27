import { projects } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { Eye, MessageCircle, Plus } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <PageHeader
        title="Your projects"
        description="Manage WhatsApp Business accounts across brands"
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Create project
          </Button>
        }
      />

      <div className="mb-6 flex items-center gap-2">
        <span className="h-6 w-1 rounded-full bg-awaaz-primary" />
        <h2 className="font-semibold text-slate-900">Recent projects</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} hover>
            <CardBody className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-slate-900">{project.name}</h3>
                {project.status === "connected" ? (
                  <StatusPill variant="success" dot>
                    Live
                  </StatusPill>
                ) : (
                  <StatusPill variant="warning">Setup</StatusPill>
                )}
              </div>
              {project.status === "connected" ? (
                <div className="mt-4 space-y-2 text-sm">
                  <p className="flex items-center gap-2 text-slate-700">
                    <MessageCircle className="h-4 w-4 text-whatsapp" />
                    {project.phone}
                  </p>
                  <p className="font-mono text-xs text-muted">WABA {project.waba}</p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted">{project.status}</p>
              )}
              <p className="mt-4 text-xs text-muted">Created {project.createdAt}</p>
              <Link href="/dashboard" className="mt-5 block">
                <Button variant="secondary" className="w-full">
                  <Eye className="h-4 w-4" />
                  Open dashboard
                </Button>
              </Link>
            </CardBody>
          </Card>
        ))}
      </div>
    </main>
  );
}
