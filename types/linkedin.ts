// types/linkedin.ts

// STEP 1 response
export interface LinkedinFetchResponse {
  status: string;
  username: string;
  saved_files: {
    optimized: string;
    raw: string;
  };
}

// STEP 2 response
export interface LinkedinAnalyzeResponse {
  status: string;
  username: string;
  topics: unknown; // or your proper Topics type if defined
  saved_files: {
    filtered: string;
    topics: string;
  };
}

export interface LinkedinTopic {
  main_topic: string;
  subtopics: string[];
  broad_search_terms: string[];
  specific_angles: string[];
}

export interface LinkedinTopicsData {
  topics: {
    topics: LinkedinTopic[];
  };
  saved_files: {
    topics: string;
  };
  username: string;
}
