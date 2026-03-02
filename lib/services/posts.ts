import { apiClient } from "../api-client"

export async function generatePosts(mainTopic: string) {
  return apiClient("/posts/generate-from-final-data", {
    method: "POST",
    body: JSON.stringify({
      inputs: {
        linkedin_file: "storage/posts/final_data_linkedin.json",
        trends_file: "storage/posts/final_data_trends.json",
      },
      "main_topic": "GTM Strategy",
      mode: "mix",
      limits: {
        linkedin_texts: 40,
        trends_texts: 30,
        max_total_texts: 50,
      },
      sampling: {
        dedupe: true,
        shuffle: true,
      },
      generation: {
        model: "gemini-2.5-flash",
        tone: "authoritative, practical, founder-operator",
        output_count: 3,
      },
      save: {
        filename_prefix: "final_linkedin_posts",
      },
    }),
  })
}