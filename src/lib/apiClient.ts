import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";
import { ensureValidToken, forceRegenerateToken } from "@/utils/redis";
import {
  createApiClient,
  createApiClientWithoutAuth,
} from "headless-api-wrapper";
import { cookies } from "next/headers";
import routes from "headless-artist-marketplace/routes";
import {
  ArtistApi,
  ArtworkApi,
  BrandApi,
} from "headless-artist-marketplace/apis";

// Type for API errors with response status
interface ApiError extends Error {
  response?: {
    status: number;
    data?: unknown;
    headers?: Record<string, string>;
  };
  status?: number;
}

// Type for request builder methods
interface RequestBuilder {
  body?: (data: unknown) => RequestBuilder;
  query?: (data: unknown) => RequestBuilder;
  execute: () => Promise<unknown>;
}

// Type for request configuration
interface RequestConfig {
  body?: unknown;
  query?: unknown;
  headers?: Record<string, string>;
}

const API_URL = process.env.API_URL ?? "";

// Helper function to create a configured client with all necessary configuration
const createConfiguredClient = async (apiToken: string) => {
  const client = createApiClient(apiToken, API_URL);
  client.setExternalRoutes(routes);
  client.setExternalApis({
    artist: ArtistApi,
    artwork: ArtworkApi,
    brand: BrandApi,
  });

  const storeDetails = await fetchStoreDetailsFromCookies();
  if (storeDetails) {
    client.setGlobalData({ storeId: storeDetails.storeId });
  }
  const currency = await fetchCurrentCurrencyFromCookies();
  client.setGlobalData({ currencyCode: currency });

  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  client.setGlobalData({ customerGroupId });

  const customerToken = (await cookies()).get(
    COOKIE_STORAGE_KEY.AUTH_TOKEN
  )?.value;
  if (customerToken) {
    client.setGlobalHeaders({ CustomerToken: `Bearer ${customerToken}` });
  }

  return client;
};

// Helper function to create a configured customer client with all necessary configuration
const createConfiguredCustomerClient = async (
  apiToken: string,
  customerToken: string
) => {
  const client = createApiClient(apiToken, API_URL);
  client.setGlobalHeaders({ CustomerToken: `Bearer ${customerToken}` });

  const storeDetails = await fetchStoreDetailsFromCookies();
  if (storeDetails) {
    client.setGlobalData({ storeId: storeDetails.storeId });
  }
  const currency = await fetchCurrentCurrencyFromCookies();
  client.setGlobalData({ currencyCode: currency });

  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  client.setGlobalData({ customerGroupId });

  return client;
};

// Helper function to check if error is 401 Unauthorized
const isUnauthorizedError = (error: unknown): error is ApiError => {
  return (
    typeof error === "object" &&
    error !== null &&
    ("response" in error || "status" in error) &&
    ((error as ApiError).response?.status === 401 ||
      (error as ApiError).status === 401)
  );
};

// Helper function to check if we're in a cached context
// by attempting to access cookies - if it fails, we're in a cached context
const isInCachedContext = async (): Promise<boolean> => {
  try {
    await cookies();
    return false;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    // Check if the error is about accessing dynamic data in cached context
    if (
      errorMessage.includes("unstable_cache") ||
      errorMessage.includes("cached with") ||
      errorMessage.includes("Dynamic data sources")
    ) {
      return true;
    }
    // If it's a different error, rethrow it
    throw error;
  }
};

// Helper function to wrap request builder with 401 error handling
const wrapRequestBuilder = (
  requestBuilder: RequestBuilder,
  endpoint: string
): RequestBuilder => {
  // Store the request configuration
  const requestConfig: RequestConfig = {};

  // Wrap body method to store the body
  const originalBody = requestBuilder.body?.bind(requestBuilder);
  if (originalBody) {
    requestBuilder.body = (data: unknown) => {
      requestConfig.body = data;
      const result = originalBody(data);
      // If body returns the builder for chaining, return wrapped builder
      return result === requestBuilder ? requestBuilder : result;
    };
  }

  // Wrap query method to store the query
  const originalQuery = requestBuilder.query?.bind(requestBuilder);
  if (originalQuery) {
    requestBuilder.query = (data: unknown) => {
      requestConfig.query = data;
      const result = originalQuery(data);
      // If query returns the builder for chaining, return wrapped builder
      return result === requestBuilder ? requestBuilder : result;
    };
  }

  // Wrap execute method to handle 401 errors
  const originalExecute = requestBuilder.execute.bind(requestBuilder);
  requestBuilder.execute = async () => {
    try {
      return await originalExecute();
    } catch (error: unknown) {
      // Check if error is 401 Unauthorized
      if (isUnauthorizedError(error)) {
        // Check if we're in a cached context - if so, skip retry and let cache wrapper handle it
        const inCachedContext = await isInCachedContext();
        if (inCachedContext) {
          console.log("[apiClient] 401 error detected in cached context, skipping retry - will retry outside cache");
          throw error; // Throw error to let cache wrapper handle it
        }

        console.log("[apiClient] 401 error detected, regenerating token and retrying...");
        try {
          // Force regenerate token
          const newToken = await forceRegenerateToken();

          // Create a new client with the regenerated token
          const newClient = await createConfiguredClient(newToken);

          // Recreate the request with stored configuration
          const retryRequestBuilder = newClient.request(endpoint) as RequestBuilder;

          // Apply stored configuration
          if (requestConfig.query !== undefined && retryRequestBuilder.query) {
            retryRequestBuilder.query(requestConfig.query);
          }
          if (requestConfig.body !== undefined && retryRequestBuilder.body) {
            retryRequestBuilder.body(requestConfig.body);
          }

          return await retryRequestBuilder.execute();
        } catch (retryError: unknown) {
          console.error("[apiClient] Failed to regenerate token and retry:", retryError);
          throw error; // Throw original error if retry fails
        }
      }
      throw error;
    }
  };

  return requestBuilder;
};

// Helper function to wrap customer client request builder with 401 error logging
const wrapCustomerRequestBuilder = (
  requestBuilder: RequestBuilder,
  endpoint: string
): RequestBuilder => {
  // Store the request configuration
  const requestConfig: RequestConfig = {};

  // Wrap body method to store the body
  const originalBody = requestBuilder.body?.bind(requestBuilder);
  if (originalBody) {
    requestBuilder.body = (data: unknown) => {
      requestConfig.body = data;
      const result = originalBody(data);
      // If body returns the builder for chaining, return wrapped builder
      return result === requestBuilder ? requestBuilder : result;
    };
  }

  // Wrap query method to store the query
  const originalQuery = requestBuilder.query?.bind(requestBuilder);
  if (originalQuery) {
    requestBuilder.query = (data: unknown) => {
      requestConfig.query = data;
      const result = originalQuery(data);
      // If query returns the builder for chaining, return wrapped builder
      return result === requestBuilder ? requestBuilder : result;
    };
  }

  // Wrap execute method to log 401 errors
  const originalExecute = requestBuilder.execute.bind(requestBuilder);
  requestBuilder.execute = async () => {
    try {
      return await originalExecute();
    } catch (error: unknown) {
      // Check if error is 401 Unauthorized
      if (isUnauthorizedError(error)) {
        const apiError = error as ApiError;
        console.log("[createCustomerClientInstance] 401 Unauthorized error detected");
        console.log("[createCustomerClientInstance] Endpoint:", endpoint);
        console.log("[createCustomerClientInstance] Error status:", apiError.response?.status || apiError.status);
        console.log("[createCustomerClientInstance] Error response data:", apiError.response?.data);
        console.log("[createCustomerClientInstance] Error response headers:", apiError.response?.headers);
        console.log("[createCustomerClientInstance] Full error:", error);

        // Check if response data has headersSent: null
        const responseData = apiError.response?.data;
        if (
          responseData &&
          typeof responseData === "object" &&
          "headersSent" in responseData &&
          responseData.headersSent === null
        ) {
          throw error;
        } else {
          // headersSent is not null or not present - regenerate admin token and retry
          // Check if we're in a cached context - if so, skip retry and let cache wrapper handle it
          const inCachedContext = await isInCachedContext();
          if (inCachedContext) {
            console.log("[createCustomerClientInstance] 401 error detected in cached context, skipping retry - will retry outside cache");
            throw error; // Throw error to let cache wrapper handle it
          }

          console.log("[createCustomerClientInstance] 401 error detected, regenerating admin token and retrying...");
          try {
            // Force regenerate admin token
            const newToken = await forceRegenerateToken();

            // Get customer token from cookies
            const customerToken = (await cookies()).get(
              COOKIE_STORAGE_KEY.AUTH_TOKEN
            )?.value;

            if (!customerToken) {
              console.error("[createCustomerClientInstance] Customer token not found, cannot retry");
              throw error; // Throw original error if customer token is missing
            }

            // Create a new customer client with the regenerated admin token
            const newClient = await createConfiguredCustomerClient(newToken, customerToken);

            // Recreate the request with stored configuration
            const retryRequestBuilder = newClient.request(endpoint) as RequestBuilder;

            // Apply stored configuration
            if (requestConfig.query !== undefined && retryRequestBuilder.query) {
              retryRequestBuilder.query(requestConfig.query);
            }
            if (requestConfig.body !== undefined && retryRequestBuilder.body) {
              retryRequestBuilder.body(requestConfig.body);
            }

            return await retryRequestBuilder.execute();
          } catch (retryError: unknown) {
            console.error("[createCustomerClientInstance] Failed to regenerate token and retry:", retryError);
            throw error; // Throw original error if retry fails
          }
        }
      }
      throw error;
    }
  };

  return requestBuilder;
};

async function createApiClientInstance() {
  const API_TOKEN = await ensureValidToken();

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const client = await createConfiguredClient(API_TOKEN);

  // Wrap the client's request method to automatically handle 401 errors
  const originalRequest = client.request.bind(client);
  const wrappedClient = {
    ...client,
    request: (endpoint: string) => {
      const requestBuilder = originalRequest(endpoint);
      return wrapRequestBuilder(requestBuilder, endpoint);
    },
  };

  return wrappedClient as typeof client;
}

export async function createCustomerClientInstance() {
  const API_TOKEN = await ensureValidToken();

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const customerToken = (await cookies()).get(
    COOKIE_STORAGE_KEY.AUTH_TOKEN
  )?.value;
  if (!customerToken) {
    return null;
  }

  const client = await createConfiguredCustomerClient(API_TOKEN, customerToken);

  // Wrap the client's request method to automatically log 401 errors
  const originalRequest = client.request.bind(client);
  const wrappedClient = {
    ...client,
    request: (endpoint: string) => {
      const requestBuilder = originalRequest(endpoint);
      return wrapCustomerRequestBuilder(requestBuilder, endpoint);
    },
  };

  return wrappedClient as typeof client;
}

export default createApiClientInstance;

export const clientWithoutToken = createApiClientWithoutAuth(API_URL);