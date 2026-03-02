// types/semrush.ts

export interface AnalyzeResponse {
  main_topic: string;
  saved_semrush_file: string;
}

export interface SelectedKeyword {
  keyword: string;
  search_volume: number;
}

export interface SelectKeywordsResponse {
  best_keywords: unknown[];
  breakdown_by_original_query: unknown[];
  generated_at: string;
  main_topic: string;
  min_search_volume: number;
  saved_file: string;
  source_semrush_file: string;
  top_n: number;
}
