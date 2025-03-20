import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import {
  fetchCurrentCurrencyFromCookies,
  fetchStoreDetailsFromCookies,
} from "./cookies";
import { cookies } from "next/headers";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import { unstable_cache } from "next/cache";

interface CacheConfig {
  cacheTitle?: string;
  tagsTitle?: string;
}

export const getCacheConfig = ({ cacheTitle, tagsTitle }: CacheConfig = {}) => {
  const storeDetails = fetchStoreDetailsFromCookies() ?? { storeId: "default" };
  const customerGroupId =
    cookies().get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID)?.value ??
    NOT_LOGGED_IN_CUSTOMER_GROUP_ID;
  const currencyCode = fetchCurrentCurrencyFromCookies();

  const storeIdentifier = `${storeDetails.storeId}-${customerGroupId}-${currencyCode}`;

  return {
    cacheKey: `${cacheTitle}-${storeIdentifier}`,
    tags: [`${tagsTitle}-${storeIdentifier}`],
    storeId: storeDetails.storeId,
  };
};

type CacheOptions = {
  cacheTitle: string;
  tagsTitle: string;
  revalidate?: number;
};

export async function fetchWithCache<T>(
  fetchFunction: () => Promise<T>,
  cacheOptions: CacheOptions
): Promise<T> {
  const { cacheTitle, tagsTitle, revalidate } = cacheOptions;

  // Generate cache configuration
  const { cacheKey, tags, storeId } = getCacheConfig({
    cacheTitle,
    tagsTitle,
  });

  // Check for storeId
  if (!storeId) {
    throw new Error("Store ID is missing. Cache cannot be configured.");
  }

  // Set default cache time if not provided
  const cacheTime = revalidate ?? CACHE_EXPIRATION_TIME;

  try {
    if (process.env.NEXT_ENABLE_CACHE === "true") {
      // Use cached response if caching is enabled
      return await unstable_cache(async () => fetchFunction(), [cacheKey], {
        tags,
        revalidate: cacheTime,
      })();
    }

    // If caching is disabled, directly execute the fetchFunction
    return await fetchFunction();
  } catch (error) {
    // Improved error handling for unexpected scenarios
    console.error(
      `Cache or fetch operation failed. Error: ${(error as Error).message}`
    );
    return await fetchFunction();
  }
}
