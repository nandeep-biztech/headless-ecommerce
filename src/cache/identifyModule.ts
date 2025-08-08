import { SettingsAPI } from "headless-api-wrapper-types";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import { getBlogSettings } from "@/actions/settings";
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

// Utility function to identify module
export const identifyModule = async (url_key: string): Promise<string> => {
  try {
    await connectRedis();

    // Check Redis cache
    const existingMapping = await getCachedMapping(URL_KEYS_MAPPING);
    if (existingMapping[url_key]) {
      return existingMapping[url_key];
    }

    // Fetch blog settings
    const blogSettings = await getBlogSettings();
    if (!blogSettings.blogUrl) {
      console.warn("Blog settings not found.");
      return "notFound";
    }

    if (blogSettings.blogUrl === url_key) {
      const remainingTTL = await getRemainingTTL(
        URL_KEYS_MAPPING,
        CACHE_EXPIRATION_TIME
      );

      const newMapping: CachedMapping = {
        ...existingMapping,
        [url_key]: "blog",
      };
      await updateCache(URL_KEYS_MAPPING, newMapping, remainingTTL);

      return "blog";
    }

    // Fetch from API
    const storeCode = await getCookie("CURRENT_STORE_CODE");
    const response: SettingsAPI.IdentifyModuleResponse = await (await client())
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
};
