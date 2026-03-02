import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  icon?: ReactNode;
  label: string;
  value: string | number;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
}

export default function StatCard({
  icon,
  label,
  value,
  className,
  labelClassName,
  valueClassName,
}: Props) {
  return (
    <Card className={cn("gap-0 py-2", className)}>
      <CardContent className="p-4 space-y-2">
        <div
          className={cn(
            "flex items-center gap-2 text-sm text-muted-foreground",
            labelClassName,
          )}
        >
          {icon}
          {label}
        </div>

        <p className={cn("text-2xl font-semibold", valueClassName)}>{value}</p>
      </CardContent>
    </Card>
  );
}
