"use client";

import { useState } from "react";
import TrendingFilters from "./TrendingFilters";
import TrendingEmptyState from "./TrendingEmptyState";
import TrendingTopicsList from "./TrendingTopicsList";
import { fetchTrends } from "@/lib/services/trends";

export interface Topic {
  title: string;
  category: string;
  searchVolume: string;
  increase: string;
  relatedTrends: string[];
}

export default function TrendingSection() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchTrendingTopics = async (filters: {
    category: string;
    geo: string;
    time: string;
  }) => {
    try {
      setHasSearched(true);
      setLoading(true);

      const data = await fetchTrends(filters);

      if (!data.success) {
        setTopics([]);
        return;
      }

      const limitedResults = (data.trending_searches ?? [])
        .slice(0, 25)
        .map((item: any) => ({
          title: item.query,
          category: item.categories?.[0]?.name ?? "Other",
          searchVolume: item.search_volume.toLocaleString(),
          increase: `${item.increase_percentage}%`,
          relatedTrends: item.trend_breakdown ?? [],
        }));

      setTopics(limitedResults);
      setSelectedTopic(null);
    } catch (error) {
      console.error(error);
      setTopics([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Filters */}
      <TrendingFilters onSearch={fetchTrendingTopics} loading={loading} />

      {/* Initial State */}
      {!hasSearched && <TrendingEmptyState />}

      {/* Loading State */}
      {loading && (
        <div className="text-center mt-10">
          <p className="text-muted-foreground">Loading trending topics...</p>
        </div>
      )}

      {/* Topics List */}
      {hasSearched && !loading && topics.length > 0 && (
        <TrendingTopicsList
          topics={topics}
          selectedTopic={selectedTopic}
          onSelect={setSelectedTopic}
        />
      )}

      {/* No Results */}
      {hasSearched && !loading && topics.length === 0 && (
        <div className="text-center mt-10">
          <p className="text-muted-foreground">
            No topics found for selected filters.
          </p>
        </div>
      )}
    </div>
  );
}
