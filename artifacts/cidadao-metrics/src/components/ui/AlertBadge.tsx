import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AlertBadgeProps {
  status: 'success' | 'warning' | 'error' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

export function AlertBadge({ status, children, className }: AlertBadgeProps) {
  const statusStyles = {
    success: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    error: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
    neutral: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  };

  const dotStyles = {
    success: "bg-green-500",
    warning: "bg-yellow-500",
    error: "bg-red-500",
    neutral: "bg-gray-500",
  };

  return (
    <Badge variant="outline" className={cn("pl-1.5 flex items-center gap-1.5 font-medium shadow-none", statusStyles[status], className)}>
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", dotStyles[status])} />
      {children}
    </Badge>
  );
}
