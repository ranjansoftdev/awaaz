export const stats = [
  {
    label: "Total Conversations",
    value: "2,847",
    change: "+12.5%",
    trend: "up" as const,
  },
  {
    label: "Messages Sent",
    value: "18,432",
    change: "+8.2%",
    trend: "up" as const,
  },
  {
    label: "Active Campaigns",
    value: "6",
    change: "2 scheduled",
    trend: "neutral" as const,
  },
  {
    label: "Delivery Rate",
    value: "98.4%",
    change: "+0.3%",
    trend: "up" as const,
  },
];

export const conversations = [
  {
    id: "1",
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    lastMessage: "Thanks! When will my order ship?",
    time: "2m ago",
    unread: 2,
    tag: "Support",
    assigned: "You",
  },
  {
    id: "2",
    name: "Rahul Verma",
    phone: "+91 87654 32109",
    lastMessage: "I want to know about your pricing plans",
    time: "15m ago",
    unread: 1,
    tag: "Sales",
    assigned: "Amit",
  },
  {
    id: "3",
    name: "Sneha Patel",
    phone: "+91 76543 21098",
    lastMessage: "Payment received, thank you!",
    time: "1h ago",
    unread: 0,
    tag: "Billing",
    assigned: "You",
  },
  {
    id: "4",
    name: "Arjun Mehta",
    phone: "+91 65432 10987",
    lastMessage: "Can you send the brochure?",
    time: "3h ago",
    unread: 0,
    tag: "Lead",
    assigned: "Unassigned",
  },
  {
    id: "5",
    name: "Kavya Reddy",
    phone: "+91 54321 09876",
    lastMessage: "Order #4521 delivered successfully",
    time: "Yesterday",
    unread: 0,
    tag: "Delivery",
    assigned: "Priya",
  },
];

export const chatMessages = [
  {
    id: "1",
    sender: "customer",
    text: "Hi, I placed order #4521 yesterday. Can you check the status?",
    time: "10:24 AM",
  },
  {
    id: "2",
    sender: "agent",
    text: "Hello Priya! Let me check that for you right away.",
    time: "10:25 AM",
  },
  {
    id: "3",
    sender: "agent",
    text: "Your order #4521 is packed and will ship today. You'll receive tracking details shortly.",
    time: "10:26 AM",
  },
  {
    id: "4",
    sender: "customer",
    text: "Thanks! When will my order ship?",
    time: "10:28 AM",
  },
];

export const customers = [
  {
    id: "1",
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "priya@email.com",
    tags: ["VIP", "Support"],
    lastActive: "2m ago",
    status: "Active",
  },
  {
    id: "2",
    name: "Rahul Verma",
    phone: "+91 87654 32109",
    email: "rahul@email.com",
    tags: ["Lead"],
    lastActive: "15m ago",
    status: "Active",
  },
  {
    id: "3",
    name: "Sneha Patel",
    phone: "+91 76543 21098",
    email: "sneha@email.com",
    tags: ["Billing"],
    lastActive: "1h ago",
    status: "Active",
  },
  {
    id: "4",
    name: "Arjun Mehta",
    phone: "+91 65432 10987",
    email: "arjun@email.com",
    tags: ["Lead", "Hot"],
    lastActive: "3h ago",
    status: "Inactive",
  },
];

export const campaigns = [
  {
    id: "1",
    name: "Summer Sale 2026",
    status: "Completed",
    sent: 5420,
    delivered: 5312,
    read: 3891,
    replied: 412,
    date: "Jun 20, 2026",
  },
  {
    id: "2",
    name: "New Product Launch",
    status: "Running",
    sent: 2100,
    delivered: 2089,
    read: 1543,
    replied: 187,
    date: "Jun 25, 2026",
  },
  {
    id: "3",
    name: "Abandoned Cart Reminder",
    status: "Scheduled",
    sent: 0,
    delivered: 0,
    read: 0,
    replied: 0,
    date: "Jun 28, 2026",
  },
];

export const templates = [
  {
    id: "1",
    name: "order_confirmation",
    category: "Utility",
    language: "English",
    status: "Approved",
    body: "Hi {{1}}, your order #{{2}} has been confirmed. Total: ₹{{3}}",
  },
  {
    id: "2",
    name: "shipping_update",
    category: "Utility",
    language: "English",
    status: "Approved",
    body: "Great news {{1}}! Your order is on the way. Track: {{2}}",
  },
  {
    id: "3",
    name: "summer_promo",
    category: "Marketing",
    language: "English",
    status: "Pending",
    body: "🎉 Summer Sale! Get {{1}}% off. Shop now: {{2}}",
  },
];

export const teamMembers = [
  {
    id: "1",
    name: "You (Vendor)",
    email: "vendor@awaaz.io",
    role: "Vendor",
    status: "Active",
    lastLogin: "Now",
  },
  {
    id: "2",
    name: "Amit Kumar",
    email: "amit@awaaz.io",
    role: "Agent",
    status: "Active",
    lastLogin: "2h ago",
  },
  {
    id: "3",
    name: "Priya Singh",
    email: "priya@awaaz.io",
    role: "Agent",
    status: "Active",
    lastLogin: "Yesterday",
  },
];

export const integrations = [
  {
    id: "shopify",
    name: "Shopify",
    description: "Sync orders, customers, and abandoned carts",
    connected: true,
    icon: "🛍️",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    description: "Connect your WordPress store",
    connected: false,
    icon: "🛒",
  },
  {
    id: "razorpay",
    name: "Razorpay",
    description: "Send payment links via WhatsApp",
    connected: true,
    icon: "💳",
  },
  {
    id: "sheets",
    name: "Google Sheets",
    description: "Export contacts and campaign reports",
    connected: false,
    icon: "📊",
  },
  {
    id: "n8n",
    name: "n8n",
    description: "Build custom automation workflows",
    connected: false,
    icon: "⚡",
  },
];

export const recentActivity = [
  { action: "Campaign sent", detail: "Summer Sale 2026 — 5,420 recipients", time: "2h ago" },
  { action: "Template approved", detail: "shipping_update template is now live", time: "5h ago" },
  { action: "New contact imported", detail: "1,240 contacts from CSV", time: "Yesterday" },
  { action: "Agent added", detail: "Priya Singh joined the team", time: "2 days ago" },
];
