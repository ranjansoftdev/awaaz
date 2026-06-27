import {
  Bot,
  CreditCard,
  FileText,
  Gift,
  LayoutDashboard,
  MessageSquare,
  Plug,
  Send,
  Settings,
  Shield,
  Users,
  FolderKanban,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "All Projects", href: "/projects", icon: FolderKanban },
    ],
  },
  {
    title: "Messaging",
    items: [
      { label: "Contacts", href: "/contacts", icon: Users },
      { label: "Live Chat", href: "/chat", icon: MessageSquare },
      { label: "Templates", href: "/templates", icon: FileText },
      { label: "Campaigns", href: "/campaigns", icon: Send },
    ],
  },
  {
    title: "Automation",
    items: [{ label: "AI Chatbot", href: "/chatbot", icon: Bot }],
  },
  {
    title: "Account",
    items: [
      { label: "Bill & Pay", href: "/bill-pay", icon: CreditCard },
      { label: "Integrations", href: "/integrations", icon: Plug },
      { label: "Settings", href: "/settings", icon: Settings },
      { label: "Role", href: "/role", icon: Shield },
      { label: "Invite & Earn", href: "/invite-earn", icon: Gift },
    ],
  },
];

export const mainNav: NavItem[] = navGroups.flatMap((g) => g.items);

export const settingsSubNav = [
  { label: "API Key", href: "/settings" },
  { label: "Webhooks", href: "/settings/webhooks" },
  { label: "Auto Reply", href: "/settings/auto-reply" },
  { label: "Welcome Message", href: "/settings/welcome" },
  { label: "Quick Reply", href: "/settings/quick-reply" },
  { label: "Tags", href: "/settings/tags" },
];
