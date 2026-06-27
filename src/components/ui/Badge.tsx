type BadgeProps = {
  children: React.ReactNode;
  variant?:
    | "default"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "ai"
    | "human";
};

const variants = {
  default: "bg-slate-100 text-slate-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  info: "bg-blue-50 text-blue-700",
  ai: "bg-indigo-50 text-indigo-700",
  human: "bg-orange-50 text-orange-700",
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeProps["variant"]> = {
    pending_payment: "warning",
    paid: "info",
    preparing: "info",
    out_for_delivery: "info",
    ready_for_pickup: "success",
    completed: "success",
    cancelled: "danger",
  };
  const labels: Record<string, string> = {
    pending_payment: "Pending Payment",
    paid: "Paid",
    preparing: "Preparing",
    out_for_delivery: "Out for Delivery",
    ready_for_pickup: "Ready for Pickup",
    completed: "Completed",
    cancelled: "Cancelled",
  };
  return (
    <Badge variant={map[status] ?? "default"}>
      {labels[status] ?? status}
    </Badge>
  );
}

export function StockBadge({
  status,
}: {
  status: "in_stock" | "low_stock" | "out_of_stock";
}) {
  const map = {
    in_stock: { variant: "success" as const, label: "In Stock" },
    low_stock: { variant: "warning" as const, label: "Low Stock" },
    out_of_stock: { variant: "danger" as const, label: "Out of Stock" },
  };
  const { variant, label } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
}
