import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

import { Sparkles, TrendingUp, BarChart } from "lucide-react";

import { Topic } from "./TrendingSection";
import StatCard from "../common/StatCard";
import { fetchTweets, filterOptimizedTweets } from "@/lib/services/twitter";
import { generatePosts } from "@/lib/services/posts";

export default function SelectedTopicDetails({ topic }: { topic: Topic }) {
  const [loadingStage, setLoadingStage] = useState<
    "fetching" | "filtering" | "generating" | null
  >(null);

  const [completed, setCompleted] = useState(false);

  const handleFullPipeline = async () => {
    try {
      setCompleted(false);

      // 1️⃣ Fetch Tweets
      setLoadingStage("fetching");
      await fetchTweets(topic.title);

      // 2️⃣ Filter Tweets
      setLoadingStage("filtering");
      await filterOptimizedTweets();

      // 3️⃣ Generate Posts
      setLoadingStage("generating");
      let data = await generatePosts(topic.title);

      console.log("Generated Posts:", data);

      setCompleted(true);
    } catch (error) {
      console.error("Pipeline failed:", error);
    } finally {
      setLoadingStage(null);
    }
  };

  return (
    <Card className="p-6 space-y-6">
      {/* Header */}
      <CardHeader className="p-0">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles size={18} />
          Selected Topic: {topic.title.toLowerCase()}
        </CardTitle>
      </CardHeader>

      {/* Stats Row */}
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard
          icon={<BarChart size={16} />}
          label="Search Volume"
          value={topic.searchVolume}
        />

        <StatCard
          icon={<TrendingUp size={16} />}
          label="Increase"
          value={topic.increase}
          className="bg-green-50 border-green-200"
          labelClassName="text-green-700"
          valueClassName="text-green-700"
        />

        <StatCard label="Related Trends" value={topic.relatedTrends.length} />
      </div>

      {/* Related Trends */}
      <div className="space-y-3">
        <h3 className="font-medium">All Related Trends</h3>

        <div className="flex flex-wrap gap-2">
          {topic.relatedTrends.map((trend, index) => (
            <Badge key={trend} variant="secondary">
              {index + 1}. {trend}
            </Badge>
          ))}
        </div>
      </div>

      {/* Search Tweets Button */}
      <div className="pt-4 border-t">
        <Button
          onClick={handleFullPipeline}
          disabled={loadingStage !== null || completed}
          className="w-full"
        >
          {loadingStage === "fetching" && "Fetching Tweets..."}
          {loadingStage === "filtering" && "Filtering High-Quality Content..."}
          {loadingStage === "generating" && "Generating LinkedIn Posts..."}
          {!loadingStage && !completed && "Generate Final Posts"}
          {completed && "Completed ✓"}
        </Button>

        {loadingStage && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="p-6 text-center space-y-4">
              <div className="animate-spin h-6 w-6 border-2 border-black border-t-transparent rounded-full mx-auto" />
              <p className="text-sm font-medium">
                {loadingStage === "fetching" && "Fetching Tweets..."}
                {loadingStage === "filtering" && "Filtering Optimized Data..."}
                {loadingStage === "generating" && "Generating Final Posts..."}
              </p>
            </Card>
          </div>
        )}
      </div>
    </Card>
  );
}
