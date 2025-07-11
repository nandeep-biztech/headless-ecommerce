import { CACHE_EXPIRATION_TIME } from "@/constants";
import { unstable_cache } from "next/cache";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "../utils/cookies";

interface CacheConfig {
  cacheTitle?: string;
  tagsTitle?: string;
}

export const getCacheConfig = async ({
  cacheTitle,
  tagsTitle,
}: CacheConfig = {}) => {
  const storeDetails = (await fetchStoreDetailsFromCookies()) ?? {
    storeId: "default",
  };
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyCode = await fetchCurrentCurrencyFromCookies();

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
  // If caching is disabled, directly execute the fetchFunction
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return await fetchFunction();
  }

  const { cacheTitle, tagsTitle, revalidate } = cacheOptions;

  // Generate cache configuration
  const { cacheKey, tags, storeId } = await getCacheConfig({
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
    // Use cached response if caching is enabled
    return await unstable_cache(async () => fetchFunction(), [cacheKey], {
      tags,
      revalidate: cacheTime,
    })();
  } catch (error) {
    // Improved error handling for unexpected scenarios
    console.error(
      `Cache or fetch operation failed. Error: ${(error as Error).message}`
    );
    return await fetchFunction();
  }
}
