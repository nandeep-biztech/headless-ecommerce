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
  additionalParamsList?: string[];
}

export const getCacheConfig = async ({
  cacheTitle,
  tagsTitle,
  additionalParamsList,
}: CacheConfig = {}) => {
  const storeDetails = (await fetchStoreDetailsFromCookies()) ?? {
    storeId: "default",
  };
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyCode = await fetchCurrentCurrencyFromCookies();

  const hasStoreId = additionalParamsList?.some((param) =>
    param.includes("storeId")
  );
  const hasCustomerGroupId = additionalParamsList?.some((param) =>
    param.includes("customerGroupId")
  );
  const hasCurrencyCode = additionalParamsList?.some((param) =>
    param.includes("currencyCode")
  );

  const cacheKeyParts = [cacheTitle];
  const tagParts = [tagsTitle];

  if (hasStoreId) {
    cacheKeyParts.push(`${storeDetails.storeId}`);
    tagParts.push(`${storeDetails.storeId}`);
  }
  if (hasCustomerGroupId) {
    cacheKeyParts.push(`${customerGroupId}`);
    tagParts.push(`${customerGroupId}`);
  }
  if (hasCurrencyCode) {
    cacheKeyParts.push(`${currencyCode}`);
    tagParts.push(`${currencyCode}`);
  }

  return {
    cacheKey: cacheKeyParts.join("-"),
    tags: [tagParts.join("-")],
    storeId: storeDetails.storeId,
  };
};

type CacheOptions = {
  cacheTitle: string;
  tagsTitle: string;
  revalidate?: number;
  additionalParamsList?: string[];
};

export async function fetchWithCache<T>(
  fetchFunction: () => Promise<T>,
  cacheOptions: CacheOptions
): Promise<T> {
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return await fetchFunction();
  }

  const { cacheTitle, tagsTitle, revalidate, additionalParamsList } =
    cacheOptions;
  const { cacheKey, tags, storeId } = await getCacheConfig({
    cacheTitle,
    tagsTitle,
    additionalParamsList,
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
