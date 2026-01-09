import { fetchSettings } from "@/actions/settings";
import { connectRedis, deleteAllKeysExcept } from "@/cache";
import { getTranslationData } from "@/modules/translation";
import { currencyConfig, customerGroupsConfig } from "@/utils/validation";
import { revalidateTag } from "next/cache";
import { NextRequest } from "next/server";
import { Store } from "@/types/common.types";
import { getStoreConfigurations } from "@/utils/helpers";
import { updateLocaleDictionaries } from "@/modules/translation/utils/translationUpdater";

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
      storeDetails = getStoreConfigurations() ?? [];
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
    const currentStores = storeDetails.filter((store: Store) =>
      store.url.includes(hostName)
    );

    if (currentStores.length === 0) {
      const response = createResponse(
        false,
        `No store configuration found for host: ${hostName}`,
        null,
        "STORE_NOT_FOUND"
      );
      return sendJsonResponse(response, 404);
    }

    const pathname = request.nextUrl.pathname;
    const storeCode = pathname.split("/")[1];
    let currentStore: Store | null = null;
    if (currentStores.length === 1) {
      currentStore = currentStores[0];
    } else {
      currentStore =
        storeDetails.find((store: Store) => store.storeCode === storeCode) ??
        null;
    }

    if (currentStore && currentStore.withCode) {
      if (storeCode !== currentStore.storeCode) {
        const response = createResponse(
          false,
          `No store configuration found for host: ${hostName}`,
          null,
          "STORE_NOT_FOUND"
        );
        return sendJsonResponse(response, 404);
      }
    }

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
            `mega-menu-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `brand-featured-products-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `brand-filter-panel-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `brand-product-list-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
            `artist-featured-products-${currentStore.storeId}-${customerGroup.id}-${currency.currencyName}`,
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
        `cms-page-${currentStore.storeId}`,
        `contact-us-page-${currentStore.storeId}`,
        `featured-categories-${currentStore.storeId}`,
        `static-blocks-${currentStore.storeId}`,
        `settings-${currentStore.storeId}`,
        `header-${currentStore.storeId}`,
        `home-page-blogs-${currentStore.storeId}`,
        `banner-data-${currentStore.storeId}`,
        `featured-artists-${currentStore.storeId}`,
        `featured-artworks-${currentStore.storeId}`,
        `brand-detail-${currentStore.storeId}`,
        `translation`,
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

    // Translation revalidation
    let translationResult: {
      success: boolean;
      locales?: string[];
      error?: string;
    } | null = null;
    try {
      const translationData = await getTranslationData();

      if (!translationData) {
        translationResult = {
          success: false,
          error: "Failed to fetch translation data",
        };
      } else {
        // Update dictionaries with force flag
        await updateLocaleDictionaries(translationData, true);
        translationResult = {
          success: true,
          locales: Object.keys(translationData),
        };
      }
    } catch (error) {
      console.error("Translation revalidation failed:", error);
      translationResult = {
        success: false,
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
      translations: {
        success: translationResult?.success ?? false,
        ...(translationResult?.locales && {
          locales: translationResult.locales,
        }),
        ...(translationResult?.error && { error: translationResult.error }),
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
      }${translationResult?.success ? `, translations updated` : ""}
      }.`,
      undefined, // No responseData
      revalidationErrors.length > 0 ||
        !redisClearResult?.success ||
        !translationResult?.success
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
