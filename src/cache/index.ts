import { CACHE_EXPIRATION_TIME } from "@/constants";
import { createClient } from "redis";

// Initialize Redis Client
export const redisClient = createClient({ url: process.env.REDIS_URL });

export const connectRedis = async () => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return;
  }

  if (!redisClient.isOpen) {
    await redisClient
      .connect()
      .catch((err) => console.error("Redis connection error:", err.message));
  }
};

// Define types for cached data
export type CachedMapping = Record<string, string>;

// Helper function to get and parse cached data
export const getCachedMapping = async (key: string): Promise<CachedMapping> => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return {};
  }

  // Check if Redis client is connected
  if (!redisClient.isOpen) {
    return {};
  }

  const cachedData = await redisClient.get(key);
  return cachedData ? (JSON.parse(cachedData) as CachedMapping) : {};
};

// Helper function to calculate remaining TTL
export const getRemainingTTL = async (
  key: string,
  defaultTTL: number
): Promise<number> => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return defaultTTL;
  }

  // Check if Redis client is connected
  if (!redisClient.isOpen) {
    return defaultTTL;
  }

  const ttl = await redisClient.ttl(key);
  return ttl > 0 ? ttl : defaultTTL;
};

// Helper function to update Redis cache
export const updateCache = async (
  key: string,
  data: CachedMapping,
  ttl?: number
): Promise<void> => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return;
  }

  // Check if Redis client is connected
  if (!redisClient.isOpen) {
    return;
  }

  await redisClient.set(key, JSON.stringify(data), {
    EX: ttl ?? CACHE_EXPIRATION_TIME,
  });
};

export const getDataFromRedis = async (key: string) => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return null;
  }

  // Check if Redis client is connected
  if (!redisClient.isOpen) {
    return null;
  }

  const cachedData = await redisClient.get(key);
  return cachedData ? JSON.parse(cachedData) : null;
};

export const setDataInRedis = async (
  key: string,
  data: {
    status: string;
    data: object | null;
    message?: string;
  }
) => {
  // Check if caching is enabled
  if (process.env.NEXT_ENABLE_CACHE !== "true") {
    return;
  }

  // Check if Redis client is connected
  if (!redisClient.isOpen) {
    return;
  }

  // Compress with Gzip
  const jsonString = JSON.stringify(data, null, 0); // No whitespace

  await redisClient.set(key, jsonString, {
    EX: CACHE_EXPIRATION_TIME,
  });
};

export async function deleteAllKeysExcept(excludedKeys: string[] = []) {
  try {
    // Check if caching is enabled
    if (process.env.NEXT_ENABLE_CACHE !== "true") {
      return { success: true, deletedCount: 0 };
    }

    // Check if Redis client is connected
    if (!redisClient.isOpen) {
      return { success: true, deletedCount: 0 };
    }

    // Create a Set for excluded keys for O(1) lookup
    const excludedSet = new Set(excludedKeys);
    let cursor = "0";
    const keysToDelete: string[] = [];

    do {
      // Scan Redis keys in batches
      const reply = await redisClient.scan(cursor, { MATCH: "*", COUNT: 100 });
      cursor = reply.cursor; // Update cursor for next iteration
      const keys = reply.keys; // Array of keys in this batch

      // Filter out keys to exclude
      for (const key of keys) {
        if (!excludedSet.has(key)) {
          keysToDelete.push(key);
        }
      }
    } while (cursor !== "0"); // Continue until scan is complete

    // Delete all collected keys in one go (if any)
    if (keysToDelete.length > 0) {
      await redisClient.del(keysToDelete);
    }

    return { success: true, deletedCount: keysToDelete.length };
  } catch (error) {
    console.error("Error deleting keys:", error);
    throw new Error("Failed to delete Redis keys");
  }
}

