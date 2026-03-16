import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
    label?: string;
  };
  className?: string;
  chart?: ReactNode;
}

export function StatCard({ title, value, subtitle, icon, trend, className, chart }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden flex flex-col", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-card">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end pt-2 relative z-10 bg-card">
        <div className="flex items-baseline gap-2">
          <div className="text-3xl font-bold tracking-tight text-foreground">{value}</div>
          {trend && (
            <div className={cn(
              "flex items-center text-xs font-semibold",
              trend.value === 0 ? "text-muted-foreground" : trend.isPositive ? "text-green-600 dark:text-green-500" : "text-destructive"
            )}>
              {trend.value > 0 && trend.isPositive && <ArrowUpRight className="w-3 h-3 mr-0.5" />}
              {trend.value > 0 && !trend.isPositive && <ArrowDownRight className="w-3 h-3 mr-0.5" />}
              {trend.value === 0 && <Minus className="w-3 h-3 mr-0.5" />}
              {Math.abs(trend.value)}%
            </div>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1 font-medium">{subtitle}</p>
        )}
        {chart && (
          <div className="mt-4 h-12 w-full -mx-2 -mb-2 overflow-hidden">
            {chart}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
