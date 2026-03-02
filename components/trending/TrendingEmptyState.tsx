import { TrendingUp } from "lucide-react";

export default function TrendingEmptyState() {
  return (
    <div className="flex flex-col items-center mt-30 gap-2">
      <TrendingUp className="text-muted-foreground" size={40} />
      <h3 className="text-lg font-semibold">No Topics Yet</h3>
      <p className="text-sm text-muted-foreground">
        Select your filters and click &quot;Find Trending Topics&quot; to get
        started
      </p>
    </div>
  );
}
