import { fetchClient } from "@/lib/fetchClient";
import { API_ROUTES } from "@/constants/apiRoutes";
import { SettingsAPI } from "headless-api-wrapper-types";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import { createClient } from "redis";
import { getBlogSettings } from "@/actions/settings";
import { getCurrentStoreURL } from "./store";

// Constants
const URL_KEYS_MAPPING = "url_keys_mapping";

// Initialize Redis Client
const redisClient = createClient({ url: process.env.REDIS_URL });

const connectRedis = async () => {
  if (!redisClient.isOpen) {
    await redisClient
      .connect()
      .catch((err) => console.error("Redis connection error:", err.message));
  }
};

// Define types for cached data
type CachedMapping = Record<string, string>;

// Helper function to get and parse cached data
const getCachedMapping = async (key: string): Promise<CachedMapping> => {
  await connectRedis();
  const cachedData = await redisClient.get(key);
  return cachedData ? (JSON.parse(cachedData) as CachedMapping) : {};
};

// Helper function to calculate remaining TTL
const getRemainingTTL = async (
  key: string,
  defaultTTL: number
): Promise<number> => {
  await connectRedis();
  const ttl = await redisClient.ttl(key);
  return ttl > 0 ? ttl : defaultTTL;
};

// Helper function to update Redis cache
const updateCache = async (
  key: string,
  data: CachedMapping,
  ttl: number
): Promise<void> => {
  await connectRedis();
  await redisClient.set(key, JSON.stringify(data), { EX: ttl });
};

// Utility function to identify module
export const identifyModule = async (url_key: string): Promise<string> => {
  try {
    await connectRedis();

    console.log(getCurrentStoreURL(), "BASE_URL", process.env.BASE_URL);
    // Check Redis cache
    const existingMapping = await getCachedMapping(URL_KEYS_MAPPING);
    console.log("existingMapping", existingMapping);
    if (existingMapping[url_key]) {
      return existingMapping[url_key];
    }

    // Fetch from API
    const response: SettingsAPI.IdentifyModuleResponse = await fetchClient
      .endpoint(`${getCurrentStoreURL()}${API_ROUTES.IDENTIFY_MODULE}`)
      .get({ urlKey: url_key });

    console.log("response", response);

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

    return "notFound";
  } catch (error) {
    console.log("error", error);
    console.error("Failed to identify module:", (error as Error).message);
    return "notFound";
  }
};
