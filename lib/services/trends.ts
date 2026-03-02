import { apiClient } from "../api-client";

export async function fetchTrends(filters: {
  category: string;
  geo: string;
  time: string;
}) {
  const body: Record<string, any> = {
    geo: filters.geo,
    hours: Number(filters.time),
  };

  // ✅ Only include category_id if not "0"
  if (filters.category !== "0") {
    body.category_id = filters.category;
  }

  return apiClient("/trends/fetch", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
