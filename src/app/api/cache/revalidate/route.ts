import { fetchSettings } from "@/actions/settings";
import { connectRedis, deleteAllKeysExcept } from "@/cache";
import { currencyConfig, customerGroupsConfig } from "@/utils/validation";
import { revalidateTag } from "next/cache";
import { NextRequest } from "next/server";

type Store = {
  localeCode: string;
  url: string;
  storeId: number;
  withCode: boolean;
};

interface ApiResponse {
  success: boolean;
  message: string;
  data?: object | null;
  error?: string;
  timestamp: string;
}

function createResponse(
  success: boolean,
  message: string,
  data?: object | null,
  error?: string
): ApiResponse {
  return {
    success,
    message,
    data,
    error,
    timestamp: new Date().toISOString(),
  };
}

function sendJsonResponse(response: ApiResponse, status: number): Response {
  return new Response(JSON.stringify(response), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      const response = createResponse(
        false,
        "Authorization header is required",
        null,
        "MISSING_AUTH_HEADER"
      );
      return sendJsonResponse(response, 401);
    }

    // Decode the Authorization header (Basic <base64 encoded string>)
    let username: string, password: string;
    try {
      const base64Credentials = authHeader.split(" ")[1];
      if (!base64Credentials) {
        throw new Error("Invalid authorization format");
      }

      const credentials = Buffer.from(base64Credentials, "base64").toString(
        "ascii"
      );
      [username, password] = credentials.split(":");

      if (!username || !password) {
        throw new Error("Invalid credentials format");
      }
    } catch {
      const response = createResponse(
        false,
        "Invalid authorization header format",
        null,
        "INVALID_AUTH_FORMAT"
      );
      return sendJsonResponse(response, 401);
    }

    // Get credentials from environment variables
    const validUsername = process.env.API_USERNAME;
    const validPassword = process.env.API_PASSWORD;

    if (!validUsername || !validPassword) {
      const response = createResponse(
        false,
        "Server configuration error: Missing API credentials",
        null,
        "MISSING_ENV_CREDENTIALS"
      );
      return sendJsonResponse(response, 500);
    }

    if (username !== validUsername || password !== validPassword) {
      const response = createResponse(
        false,
        "Invalid credentials provided",
        null,
        "INVALID_CREDENTIALS"
      );
      return sendJsonResponse(response, 401);
    }

    // Fetch settings and validate store
    let settings;
    try {
      settings = await fetchSettings();
    } catch (error) {
      console.error("Failed to fetch settings:", error);
      const response = createResponse(
        false,
        "Failed to fetch application settings",
        null,
        "SETTINGS_FETCH_ERROR"
      );
      return sendJsonResponse(response, 500);
    }

    const customerGroups =
      settings.data?.customerGroups ?? customerGroupsConfig;
    const currencyCodes = settings.data?.currency ?? currencyConfig;

    // Parse store details
    let storeDetails: Store[] = [];
    try {
      storeDetails = process.env.STORE_DETAILS
        ? JSON.parse(process.env.STORE_DETAILS)
        : [];
    } catch (error) {
      console.error("Invalid JSON in STORE_DETAILS:", error);
      const response = createResponse(
        false,
        "Invalid store configuration",
        null,
        "INVALID_STORE_CONFIG"
      );
      return sendJsonResponse(response, 500);
    }

    const hostName = request.headers.get("host") ?? request.nextUrl.hostname;
    const currentStore = storeDetails.find(
      (store: Store) => store.url === hostName
    );

    if (!currentStore) {
      const response = createResponse(
        false,
        `No store configuration found for host: ${hostName}`,
        {
          hostName,
          availableStores: storeDetails.map((s) => ({
            url: s.url,
            storeId: s.storeId,
          })),
        },
        "STORE_NOT_FOUND"
      );
      return sendJsonResponse(response, 404);
    }

    if (!currentStore.storeId) {
      const response = createResponse(
        false,
        "Store ID is missing from configuration",
        { store: currentStore },
        "MISSING_STORE_ID"
      );
      return sendJsonResponse(response, 500);
    }

    // Perform cache revalidation
    const revalidatedTags: string[] = [];
    const revalidationErrors: string[] = [];

    try {
      customerGroups.forEach((customerGroup) => {
        currencyCodes.available.forEach((currency) => {
          const tags = [
            `product-sliders-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `featured-categories-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `static-blocks-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `mega-menu-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `settings-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `category-details-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `category-filter-panel-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `header-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
          ];

          tags.forEach((tag) => {
            try {
              revalidateTag(tag);
              revalidatedTags.push(tag);
            } catch (error) {
              console.error(`Failed to revalidate tag: ${tag}`, error);
              revalidationErrors.push(tag);
            }
          });
        });
      });

      // Revalidate additional tags
      const additionalTags = [
        `${currentStore.storeId}-cms-page`,
        `${currentStore.storeId}-contact-us-page`,
      ];

      additionalTags.forEach((tag) => {
        try {
          revalidateTag(tag);
          revalidatedTags.push(tag);
        } catch (error) {
          console.error(`Failed to revalidate tag: ${tag}`, error);
          revalidationErrors.push(tag);
        }
      });
    } catch (error) {
      console.error("Cache revalidation failed:", error);
      const response = createResponse(
        false,
        "Cache revalidation process failed",
        null,
        "REVALIDATION_ERROR"
      );
      return sendJsonResponse(response, 500);
    }

    // Clear Redis cache except for specified keys
    let redisClearResult: {
      success: boolean;
      deletedCount: number;
      error?: string;
    } | null = null;
    try {
      await connectRedis();

      // Define keys to preserve (authentication, configuration, etc.)
      const keysToPreserve = ["access_token", "token_expiry"];

      redisClearResult = await deleteAllKeysExcept(keysToPreserve);
      console.log(
        `Redis cache cleared: ${redisClearResult.deletedCount} keys deleted`
      );
    } catch (error) {
      console.error("Redis cache clearing failed:", error);
      // Don't fail the entire request, just log the error
      redisClearResult = {
        success: false,
        deletedCount: 0,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }

    // Log detailed information instead of sending in response
    console.log("Cache Revalidation Summary:", {
      store: {
        storeId: currentStore.storeId,
        url: currentStore.url,
        localeCode: currentStore.localeCode,
      },
      revalidatedTags: {
        total: revalidatedTags.length,
        tags: revalidatedTags,
        ...(revalidationErrors.length > 0 && { errors: revalidationErrors }),
      },
      redisCache: {
        cleared: redisClearResult?.success ?? false,
        deletedCount: redisClearResult?.deletedCount ?? 0,
        ...(redisClearResult?.error && { error: redisClearResult.error }),
        preservedKeys: ["access_token", "token_expiry"],
      },
      customerGroups: customerGroups.length,
      currencies: currencyCodes.available.length,
    });

    const response = createResponse(
      true,
      `Cache revalidated successfully! ${
        revalidatedTags.length
      } tags processed${
        redisClearResult?.success
          ? `, ${redisClearResult.deletedCount} Redis keys cleared`
          : ""
      }.`,
      undefined, // No responseData
      revalidationErrors.length > 0 || !redisClearResult?.success
        ? "PARTIAL_REVALIDATION"
        : undefined
    );

    return sendJsonResponse(response, 200);
  } catch (error) {
    console.error("Unexpected error in cache revalidation:", error);
    const response = createResponse(
      false,
      "An unexpected error occurred during cache revalidation",
      null,
      "INTERNAL_SERVER_ERROR"
    );
    return sendJsonResponse(response, 500);
  }
}

export async function DELETE(request: NextRequest): Promise<Response> {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      const response = createResponse(
        false,
        "Authorization header is required",
        null,
        "MISSING_AUTH_HEADER"
      );
      return sendJsonResponse(response, 401);
    }

    // Decode the Authorization header (Basic <base64 encoded string>)
    let username: string, password: string;
    try {
      const base64Credentials = authHeader.split(" ")[1];
      if (!base64Credentials) {
        throw new Error("Invalid authorization format");
      }

      const credentials = Buffer.from(base64Credentials, "base64").toString(
        "ascii"
      );
      [username, password] = credentials.split(":");

      if (!username || !password) {
        throw new Error("Invalid credentials format");
      }
    } catch {
      const response = createResponse(
        false,
        "Invalid authorization header format",
        null,
        "INVALID_AUTH_FORMAT"
      );
      return sendJsonResponse(response, 401);
    }

    // Get credentials from environment variables
    const validUsername = process.env.API_USERNAME;
    const validPassword = process.env.API_PASSWORD;

    if (!validUsername || !validPassword) {
      const response = createResponse(
        false,
        "Server configuration error: Missing API credentials",
        null,
        "MISSING_ENV_CREDENTIALS"
      );
      return sendJsonResponse(response, 500);
    }

    if (username !== validUsername || password !== validPassword) {
      const response = createResponse(
        false,
        "Invalid credentials provided",
        null,
        "INVALID_CREDENTIALS"
      );
      return sendJsonResponse(response, 401);
    }

    // Get hostname for store identification
    const hostName = request.headers.get("host") ?? request.nextUrl.hostname;

    // Parse store details
    let storeDetails: Store[] = [];
    try {
      storeDetails = process.env.STORE_DETAILS
        ? JSON.parse(process.env.STORE_DETAILS)
        : [];
    } catch (error) {
      console.error("Invalid JSON in STORE_DETAILS:", error);
      const response = createResponse(
        false,
        "Invalid store configuration",
        null,
        "INVALID_STORE_CONFIG"
      );
      return sendJsonResponse(response, 500);
    }

    const currentStore = storeDetails.find(
      (store: Store) => store.url === hostName
    );

    if (!currentStore) {
      const response = createResponse(
        false,
        `No store configuration found for host: ${hostName}`,
        {
          hostName,
          availableStores: storeDetails.map((s) => ({
            url: s.url,
            storeId: s.storeId,
          })),
        },
        "STORE_NOT_FOUND"
      );
      return sendJsonResponse(response, 404);
    }

    // Clear Redis cache except for specified keys
    let redisClearResult: {
      success: boolean;
      deletedCount: number;
      error?: string;
    };
    try {
      await connectRedis();

      // Define keys to preserve (authentication, configuration, etc.)
      const keysToPreserve = ["access_token", "token_expiry"];

      redisClearResult = await deleteAllKeysExcept(keysToPreserve);
      console.log(
        `Redis cache cleared: ${redisClearResult.deletedCount} keys deleted`
      );
    } catch (error) {
      console.error("Redis cache clearing failed:", error);
      const response = createResponse(
        false,
        "Failed to clear Redis cache",
        null,
        "REDIS_CLEAR_ERROR"
      );
      return sendJsonResponse(response, 500);
    }

    // Log detailed information instead of sending in response
    console.log("Redis Cache Clear Summary:", {
      store: {
        storeId: currentStore.storeId,
        url: currentStore.url,
        localeCode: currentStore.localeCode,
      },
      redisCache: {
        cleared: redisClearResult.success,
        deletedCount: redisClearResult.deletedCount,
        ...(redisClearResult.error && { error: redisClearResult.error }),
        preservedKeys: ["access_token", "token_expiry"],
      },
    });

    const response = createResponse(
      true,
      `Redis cache cleared successfully! ${redisClearResult.deletedCount} keys deleted.`,
      undefined // No responseData
    );

    return sendJsonResponse(response, 200);
  } catch (error) {
    console.error("Unexpected error in Redis cache clearing:", error);
    const response = createResponse(
      false,
      "An unexpected error occurred during Redis cache clearing",
      null,
      "INTERNAL_SERVER_ERROR"
    );
    return sendJsonResponse(response, 500);
  }
}
