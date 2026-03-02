"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  analyzeSemrushTopic,
  selectSemrushKeywords,
} from "@/lib/services/semrush";
import { LinkedinTopic, LinkedinTopicsData } from "@/types/linkedin";
import { SelectedKeyword, SelectKeywordsResponse } from "@/types/semrush";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import TrendingSection from "../trending/TrendingSection";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { fetchTwitterBulk } from "@/lib/services/twitter";

interface Props {
  topicsData: LinkedinTopicsData;
}

export default function LinkedinTopicsDisplay({ topicsData }: Props) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingStage, setLoadingStage] = useState<
    "analyzing" | "filtering" | "twitter" | null
  >(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalKeywords, setFinalKeywords] =
    useState<SelectKeywordsResponse | null>(null);

  const topics = topicsData.topics.topics;

  return (
    <div className="space-y-8">
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 p-8 rounded-lg border bg-card shadow-lg">
            <Loader2 className="h-8 w-8 animate-spin" />
            <div className="text-sm font-medium">
              {loadingStage === "analyzing" && "Extracting from Semrush..."}
              {loadingStage === "filtering" && "Filtering using LLM..."}
              {loadingStage === "twitter" &&
                "Fetching high-quality Twitter content..."}
            </div>
            <p className="text-xs text-muted-foreground">
              Please wait while we process your topic
            </p>
          </div>
        </div>
      )}

      {/* Topic Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {topics.map((topic: LinkedinTopic, index: number) => (
          <Card key={index} className="p-5 space-y-4">
            <h3 className="font-semibold text-base">{topic.main_topic}</h3>

            {/* Subtopics */}
            <div>
              <p className="text-xs font-medium mb-2 text-muted-foreground">
                Subtopics
              </p>
              <div className="flex flex-wrap gap-2">
                {topic.subtopics.slice(0, 4).map((sub: string, i: number) => (
                  <Badge key={i} className="bg-blue-100 text-blue-800">
                    {sub}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Broad Search Terms */}
            <div>
              <p className="text-xs font-medium mb-2 text-muted-foreground">
                Search Terms
              </p>
              <div className="flex flex-wrap gap-2">
                {topic.broad_search_terms
                  .slice(0, 4)
                  .map((term: string, i: number) => (
                    <Badge variant="secondary" key={i}>
                      {term}
                    </Badge>
                  ))}
              </div>
            </div>

            {/* Specific Angles */}
            <div>
              <p className="text-xs font-medium mb-2 text-muted-foreground">
                Angles
              </p>
              <div className="flex flex-wrap gap-2">
                {topic.specific_angles
                  .slice(0, 3)
                  .map((angle: string, i: number) => (
                    <Badge variant="outline" key={i}>
                      {angle}
                    </Badge>
                  ))}
              </div>
            </div>

            {/* Search Button */}
            <Button
              className="w-full"
              disabled={isProcessing || isCompleted}
              onClick={async () => {
                try {
                  setIsProcessing(true);
                  setLoadingStage("analyzing");
                  setFinalKeywords(null);

                  // 1️⃣ Analyze Semrush
                  const analyzeResponse = await analyzeSemrushTopic(
                    topic.main_topic,
                    `storage/linkedin/${topicsData.saved_files.topics}`,
                    topicsData.username,
                  );

                  // 2️⃣ Select Keywords
                  setLoadingStage("filtering");

                  const selectResponse = await selectSemrushKeywords(
                    analyzeResponse.main_topic,
                    analyzeResponse.saved_semrush_file,
                  );

                  // 3️⃣ Fetch Twitter
                  setLoadingStage("twitter");

                  await fetchTwitterBulk(
                    selectResponse.saved_file, // IMPORTANT
                    selectResponse.main_topic,
                    `storage/linkedin/${topicsData.saved_files.topics}`,
                  );

                  setFinalKeywords(selectResponse);
                  setIsCompleted(true);
                } catch (error) {
                  console.error("Pipeline error:", error);
                } finally {
                  setIsProcessing(false);
                  setLoadingStage(null);
                }
              }}
            >
              {isCompleted ? "Completed" : "Search Topic"}
            </Button>
          </Card>
        ))}
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="google" className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="google">Google Trend</TabsTrigger>
          <TabsTrigger value="no-google">Without Google Trend</TabsTrigger>
        </TabsList>

        <TabsContent value="google" className="mt-6">
          <TrendingSection />
        </TabsContent>

        <TabsContent value="no-google">
          <div className="mt-6">Custom topic content without Google Trends</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
