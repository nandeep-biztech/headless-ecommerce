import { cache } from "react";
import { SettingsAPI } from "headless-api-wrapper-types";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import client from "@/lib/apiClient";
import { getCookie } from "@/utils/cookies";
import {
  CachedMapping,
  connectRedis,
  getCachedMapping,
  getRemainingTTL,
  updateCache,
} from "@/cache";
import { URL_KEYS_MAPPING } from "@/cache/cache.keys";

// Request-level cache: deduplicates calls within the same render pass
export const identifyModule = cache(async (url_key: string): Promise<string> => {
  try {
    // Check if caching is enabled
    if (process.env.NEXT_ENABLE_CACHE !== "true") {
      // Skip cache and go directly to API
      const storeCode = await getCookie("CURRENT_STORE_CODE");
      const response: SettingsAPI.IdentifyModuleResponse = await(await client())
        .request("identifyModule")
        .query({ urlKey: url_key, storeCode: storeCode })
        .execute();

      return response.data?.moduleName ?? "notFound";
    }

    await connectRedis();

    // Check Redis cache
    const existingMapping = await getCachedMapping(URL_KEYS_MAPPING);
    if (existingMapping[url_key]) {
      return existingMapping[url_key];
    }

    // Fetch from API
    const storeCode = await getCookie("CURRENT_STORE_CODE");
    const response: SettingsAPI.IdentifyModuleResponse = await(await client())
      .request("identifyModule")
      .query({ urlKey: url_key, storeCode: storeCode })
      .execute();

    const moduleName = response.data?.moduleName ?? "notFound";

    // Cache the result in Redis if valid
    if (moduleName !== "notFound") {
      const updatedMapping: CachedMapping = {
        ...existingMapping,
        [url_key]: moduleName,
      };
      const remainingTTL = await getRemainingTTL(
        URL_KEYS_MAPPING,
        CACHE_EXPIRATION_TIME
      );
      await updateCache(URL_KEYS_MAPPING, updatedMapping, remainingTTL);

      return moduleName;
    }

    return "notFound";
  } catch (error) {
    console.error("Failed to identify module:", (error as Error).message);
    return "notFound";
  }
});
