// types/twitter.ts

export interface TwitterFetchResponse {
  status: string;
  saved_files?: {
    filtered?: string;
    raw?: string;
  };
}
