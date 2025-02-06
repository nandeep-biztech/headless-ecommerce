// Define a reusable type alias for query parameter values
type QueryParamValue = string | number | boolean | object | null | undefined;

function buildQueryParams(
  data: Record<string, QueryParamValue>,
  parentKey = ""
): string[][] {
  return Object.entries(data).flatMap(([key, value]) => {
    const newKey = parentKey ? `${parentKey}[${key}]` : key;

    if (Array.isArray(value)) {
      return value.flatMap((v, index) =>
        buildQueryParams({ [index]: v }, newKey)
      );
    } else if (value !== null && typeof value === "object") {
      return buildQueryParams(value as Record<string, QueryParamValue>, newKey);
    } else {
      return [[newKey, String(value)]];
    }
  });
}

class APIClient<
  TData extends Record<string, QueryParamValue> = Record<
    string,
    QueryParamValue
  >
> {
  private readonly endpointUrl: string;

  constructor(endpoint: string) {
    this.endpointUrl = endpoint;
  }

  private async request<TResponse>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    data?: Partial<TData>,
    headers: HeadersInit = {}
  ): Promise<TResponse> {
    let url = this.endpointUrl;
    const config: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    };

    if (method === "GET" && data) {
      const queryString = new URLSearchParams(
        buildQueryParams(data as Record<string, QueryParamValue>)
      ).toString();
      url += `?${decodeURI(queryString)}`;
    } else if (data) {
      config.body = JSON.stringify(data);
    }

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return response.json() as Promise<TResponse>;
  }

  get<TResponse = unknown>(data?: Partial<TData>, headers?: HeadersInit) {
    return this.request<TResponse>("GET", data, headers);
  }

  post<TResponse = unknown>(data: TData, headers?: HeadersInit) {
    return this.request<TResponse>("POST", data, headers);
  }

  put<TResponse = unknown>(data: TData, headers?: HeadersInit) {
    return this.request<TResponse>("PUT", data, headers);
  }

  delete<TResponse = unknown>(data?: Partial<TData>, headers?: HeadersInit) {
    return this.request<TResponse>("DELETE", data, headers);
  }
}

// ✅ Export an API client factory
export const fetchClient = {
  endpoint: <
    TData extends Record<string, QueryParamValue> = Record<
      string,
      QueryParamValue
    >
  >(
    endpoint: string
  ) => new APIClient<TData>(endpoint),
};
