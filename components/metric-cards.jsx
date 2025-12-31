import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../lib/utils";

// type MetricCardProps = {
//   title: string
//   value: string | number
//   description?: string
//   trend?: {
//     isPositive: boolean
//     value: number
//   }
//   icon: React.ElementType
// }

export function MetricCard({ title, value, description, trend, icon: Icon }) {
  return (
    <div className="rounded-xl border bg-background p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-2">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>

      {/* Content */}
      <div>
        <div className="text-2xl font-bold">{value}</div>

        {(trend || description) && (
          <div className="mt-1 flex items-center gap-2">
            {trend && (
              <div
                className={cn(
                  "flex items-center text-xs font-medium",
                  trend.isPositive ? "text-green-600" : "text-red-600"
                )}
              >
                {trend.isPositive ? (
                  <TrendingUp className="mr-1 h-3 w-3" />
                ) : (
                  <TrendingDown className="mr-1 h-3 w-3" />
                )}
                {trend.value}%
              </div>
            )}

            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
