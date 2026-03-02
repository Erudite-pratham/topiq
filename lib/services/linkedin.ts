import {
  LinkedinAnalyzeResponse,
  LinkedinFetchResponse,
} from "@/types/linkedin";
import { apiClient } from "../api-client";

export async function generateLinkedinTopics(
  profileUrl: string,
): Promise<LinkedinAnalyzeResponse> {
  // STEP 1
  const fetchResponse = await apiClient<LinkedinFetchResponse>(
    "/linkedin/fetch",
    {
      method: "POST",
      body: JSON.stringify({
        profile_url: profileUrl,
        limits: {
          reactions: 50,
          comments: 50,
          posts: 10,
        },
        optimize: true,
        save: true,
        save_raw: true,
      }),
    },
  );

  if (fetchResponse.status !== "ok") {
    throw new Error("LinkedIn fetch failed");
  }

  const optimizedFile = fetchResponse.saved_files.optimized;

  // STEP 2
  const analyzeResponse = await apiClient<LinkedinAnalyzeResponse>(
    "/linkedin/analyze",
    {
      method: "POST",
      body: JSON.stringify({
        source: {
          type: "file",
          filename: optimizedFile,
        },
        model: "openai/gpt-4o-mini",
        save: true,
      }),
    },
  );

  if (analyzeResponse.status !== "ok") {
    throw new Error("LinkedIn analyze failed");
  }

  return analyzeResponse;
}
