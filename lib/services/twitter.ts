// lib/services/twitter.ts

import { apiClient } from "../api-client";
import { TwitterFetchResponse } from "@/types/twitter";

export async function fetchTwitterBulk(
  semrushSelectedFile: string,
  topicName: string,
  topicsFile: string,
): Promise<TwitterFetchResponse> {
  return apiClient<TwitterFetchResponse>("/twitter/fetch-bulk", {
    method: "POST",
    body: JSON.stringify({
      source: {
        type: "semrush_selected_file",
        filepath: semrushSelectedFile,
      },
      topic_name: topicName,
      limit: 30,
      days: 50,
      lang: "en",
      sort: "Top",
      only_top: false,
      save: true,
      save_raw: true,
      storage_subdir: "linkedin_semrush",
      max_keywords: 10,
      topics_file: topicsFile,
      main_topic: topicName,
      llm_model: "gemini-2.5-flash",
      advanced: {
        minimumFavorites: 50,
        minimumReplies: 20,
        minimumRetweets: 50,
      },
    }),
  });
}


export async function fetchTweets(query: string) {
  return apiClient<TwitterFetchResponse>("/twitter/fetch", {
    method: "POST",
    body: JSON.stringify({
      query,
      limit: 30,
      days: 50,
      lang: "en",
      sort: "Top",
      include_retweets: true,
      only_top: false,
      save: true,
      save_raw: true,
      storage_subdir: "debug",
      advanced: {
        minimumFavorites: 100,
        minimumReplies: 10,
        minimumRetweets: 50,
      },
    }),
  })
}

export async function filterOptimizedTweets() {
  return apiClient("/twitter/filter-optimized", {
    method: "POST",
    body: JSON.stringify({
      include_meta: true,
      thresholds: {
        likeCount: 1000,
        retweetCount: 100,
        replyCount: 50,
        quoteCount: 10,
        bookmarkCount: 10,
      },
      min_fields: 2,
      spam_filter: true,
      dedupe: true,
      sources: {
        linkedin_semrush: "storage/twitter/linkedin_semrush",
        debug: "storage/twitter/debug",
      },
      outputs: {
        linkedin: "storage/posts/final_data_linkedin.json",
        trends: "storage/posts/final_data_trends.json",
      },
    }),
  })
}