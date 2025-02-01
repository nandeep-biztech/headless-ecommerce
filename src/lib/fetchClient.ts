class APIClient<TData = Record<string, unknown>> {
  private endpointUrl: string;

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
        Object.entries(data as Record<string, string | number | boolean>)
          .filter(([_key, value]) => value !== undefined)
          .map(([key, value]) => [key, String(value)])
      ).toString();
      url += `?${queryString}`;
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
  endpoint: <TData = Record<string, unknown>>(endpoint: string) => new APIClient<TData>(endpoint),
};
