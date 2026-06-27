export const accountStatus = {
  apiStatus: "LIVE",
  conversations: "2K",
  quality: "HIGH",
  phone: "+91 62036 74976",
  waba: "830921076753618",
  help: "+91 94088 66594",
};

export const businessProfile = {
  name: "Farmacia Drug Store",
  category: "Medical and Health",
  phone: "+91 62036 74976",
  displayNameStatus: "Approved",
};

export const credits = {
  balance: 6961,
  ratePerCredit: 0.2,
  currency: "₹",
};

export const projects = [
  {
    id: "1",
    name: "Farmacia",
    phone: null,
    waba: null,
    status: "Connect FB Manager",
    createdAt: "12 May 2026, 01:41:59 pm",
  },
  {
    id: "2",
    name: "Farmacia drug store",
    phone: "15559644974",
    waba: "1264811139015108",
    status: "connected",
    createdAt: "12 May 2026, 01:37:56 pm",
  },
  {
    id: "3",
    name: "Awaaz Demo",
    phone: "916203674976",
    waba: "830921076753618",
    status: "connected",
    createdAt: "10 May 2026, 05:08:21 pm",
  },
];

export const contacts = Array.from({ length: 25 }, (_, i) => ({
  id: String(i + 1),
  name: [
    "Vedant",
    "sun4sine",
    "AAKANSHA",
    "Priya Sharma",
    "Rahul Verma",
    "Sneha Patel",
    "Arjun Mehta",
    "Kavya Reddy",
    "Amit Kumar",
    "Neha Gupta",
  ][i % 10],
  mobile: `91${9000000000 + i * 1234567}`.slice(0, 12),
  email: "N/A",
  tags: "N/A",
  unsubscribe: "No",
  notes: "N/A",
  city: "N/A",
}));

export const conversations = [
  {
    id: "1",
    name: "Vedant",
    phone: "916203674976",
    lastMessage: "Aaj chahiye ye medicine",
    time: "Monday",
    unread: 1,
    initials: "V",
  },
  {
    id: "2",
    name: "sun4sine",
    phone: "919876543210",
    lastMessage: "Order status?",
    time: "Sunday",
    unread: 2,
    initials: "S",
  },
  {
    id: "3",
    name: "AAKANSHA",
    phone: "917654321098",
    lastMessage: "Payment link bhejo",
    time: "21/06/2026",
    unread: 0,
    initials: "A",
  },
  {
    id: "4",
    name: "Priya Sharma",
    phone: "919988776655",
    lastMessage: "Thanks for the update",
    time: "20/06/2026",
    unread: 0,
    initials: "P",
  },
];

export const chatMessages = [
  {
    id: "1",
    sender: "customer" as const,
    text: "Aaj chahiye ye medicine",
    time: "10:24 AM",
    type: "text" as const,
  },
  {
    id: "2",
    sender: "customer" as const,
    text: "",
    time: "10:25 AM",
    type: "image" as const,
    imageLabel: "Click to download",
  },
  {
    id: "3",
    sender: "agent" as const,
    text: "Ji bilkul, aapko kaun si medicine chahiye? Hum check karte hain stock.",
    time: "10:26 AM",
    type: "text" as const,
  },
  {
    id: "4",
    sender: "customer" as const,
    text: "Paracetamol 500mg",
    time: "10:28 AM",
    type: "text" as const,
  },
];

export const templateExamples = [
  {
    id: "1",
    title: "First Message",
    category: "Trending",
    industry: "Ecommerce",
    image: "🛒",
    body: "Firsts are always special 💛\n\nGet 50% off on your first order. Use code FIRST50.\n\nShop now and save big!",
    button: "Buy NOW",
  },
  {
    id: "2",
    title: "Offer Message",
    category: "Trending",
    industry: "Ecommerce",
    image: "⏰",
    body: "Final Hours to Go! Offer Ends Soon 🔔\n\n20% off with code SAVE20\nFree delivery + Zero EMI available.",
    button: "Buy Now",
  },
  {
    id: "3",
    title: "Event Message",
    category: "General",
    industry: "Webinar",
    image: "🎤",
    body: "Dear [Name], [Brand] is back with an exclusive event!\n\nDate: [3rd December]\nLocation: [Meta Headquarters, Gurugram]",
    button: "Book your Slot",
  },
];

export const templates = [
  {
    id: "1",
    name: "new_bachat_template_20260513013635",
    category: "Marketing",
    language: "English",
    status: "Approved",
    body: "Hi {{1}}, get {{2}}% off on your order!",
  },
  {
    id: "2",
    name: "order_confirmation",
    category: "Utility",
    language: "English",
    status: "Approved",
    body: "Hi {{1}}, your order #{{2}} has been confirmed.",
  },
  {
    id: "3",
    name: "shipping_update",
    category: "Utility",
    language: "English",
    status: "Pending",
    body: "Great news {{1}}! Your order is on the way.",
  },
];

export const campaigns = [
  {
    id: "1",
    name: "First_marketting_campaign",
    templateName: "new_bachat_template_20260513013635",
    createdDate: "13 May 2026, 11:11:35 am",
    scheduledDate: "Instant",
    totalAudience: 683,
    status: "completed",
  },
];

export const billingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: "Free",
    period: "",
    subtitle: "Free plan with broadcast access",
    note: "₹0.20 per conversation + Meta API charges",
    current: true,
    cta: "Current Plan",
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹917",
    period: "/month",
    subtitle: "Growth / Accelerate",
    note: "12,000 free messaging credits / year",
    current: false,
    cta: "Start 15-Day Free Trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "₹1,999",
    period: "/month",
    subtitle: "Scale Without Limits",
    note: "Unlimited messaging — Meta charges not included",
    current: false,
    cta: "Upgrade Now",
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
];

export const teamRoles = [
  { id: "1", name: "Admin", members: 1, permissions: "Full access" },
  { id: "2", name: "Agent", members: 3, permissions: "Live chat, contacts" },
  { id: "3", name: "Viewer", members: 0, permissions: "Read only" },
];

export const templateIndustries = [
  "Ecommerce",
  "Education",
  "Banking",
  "Webinar",
  "Health Care",
  "Auto Mobile",
  "Real Estate",
  "Services",
  "Non Profit",
];
