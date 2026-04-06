import { cn } from "./ui/utils";

interface StatusBadgeProps {
  status: "completed" | "pending" | "overdue" | "confirmed" | "cancelled" | "preparing" | "shipping" | "delivered";
  children: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  const variants = {
    completed: "bg-green-100 text-green-700 border-green-200",
    pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
    overdue: "bg-red-100 text-red-700 border-red-200",
    confirmed: "bg-green-100 text-green-700 border-green-200",
    cancelled: "bg-red-100 text-red-700 border-red-200",
    preparing: "bg-blue-100 text-blue-700 border-blue-200",
    shipping: "bg-purple-100 text-purple-700 border-purple-200",
    delivered: "bg-green-100 text-green-700 border-green-200",
  };
  
  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border",
      variants[status]
    )}>
      {children}
    </span>
  );
}
