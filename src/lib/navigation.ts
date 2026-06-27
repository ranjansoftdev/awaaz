import {
  Bot,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Plug,
  Send,
  Settings,
  Tags,
  Users,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Live Chat", href: "/chat", icon: MessageSquare, badge: "12" },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Campaigns", href: "/campaigns", icon: Send },
  { label: "Templates", href: "/templates", icon: FileText },
  { label: "Tags", href: "/tags", icon: Tags },
];

export const automationNav: NavItem[] = [
  { label: "Auto Reply", href: "/auto-reply", icon: Zap },
  { label: "AI Chatbot", href: "/chatbot", icon: Bot },
];

export const settingsNav: NavItem[] = [
  { label: "Integrations", href: "/integrations", icon: Plug },
  { label: "Webhooks & API", href: "/webhooks", icon: Webhook },
  { label: "Team", href: "/team", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings },
];
