import { AnalyzeResponse, SelectKeywordsResponse } from "@/types/semrush";
import { apiClient } from "../api-client";

export async function analyzeSemrushTopic(
  topicName: string,
  filepath: string,
  username: string,
): Promise<AnalyzeResponse> {
  return apiClient<AnalyzeResponse>(
    `/semrush/analyze-topics/${encodeURIComponent(topicName)}`,
    {
      method: "POST",
      body: JSON.stringify({
        filepath,
        username,
        include_subtopics: true,
        include_broad_searchterms: true,
        include_specific_angles: false,
      }),
    },
  );
}

export async function selectSemrushKeywords(
  mainTopic: string,
  rawFile: string,
): Promise<SelectKeywordsResponse> {
  return apiClient<SelectKeywordsResponse>("/semrush/select-keywords", {
    method: "POST",
    body: JSON.stringify({
      main_topic: mainTopic,
      semrush_raw_file: rawFile,
      top_n: 10,
      min_search_volume: 3000,
    }),
  });
}
