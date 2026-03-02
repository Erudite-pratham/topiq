const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error("API Base URL is not defined");
}

export async function apiClient<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  const contentType = response.headers.get("content-type");

  let errorBody: any = null;

  if (contentType?.includes("application/json")) {
    errorBody = await response.json();
  } else {
    errorBody = await response.text();
  }

  if (!response.ok) {
    console.error("API ERROR:", {
      status: response.status,
      statusText: response.statusText,
      body: errorBody,
    });

    throw new Error(
      typeof errorBody === "string"
        ? errorBody
        : errorBody?.detail ||
          errorBody?.message ||
          "API request failed"
    );
  }

  return errorBody as T;
}