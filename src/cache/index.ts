import { CACHE_EXPIRATION_TIME } from "@/constants";
import { createClient } from "redis";
import { gzip, gunzip, gzipSync } from "zlib";
import { promisify } from "util";
import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

// Initialize Redis Client
export const redisClient = createClient({ url: process.env.REDIS_URL });

const gzipAsync = promisify(gzip);
const gunzipAsync = promisify(gunzip);

export const connectRedis = async () => {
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
  const cachedData = await redisClient.get(key);
  return cachedData ? (JSON.parse(cachedData) as CachedMapping) : {};
};

// Helper function to calculate remaining TTL
export const getRemainingTTL = async (
  key: string,
  defaultTTL: number
): Promise<number> => {
  const ttl = await redisClient.ttl(key);
  return ttl > 0 ? ttl : defaultTTL;
};

// Helper function to update Redis cache
export const updateCache = async (
  key: string,
  data: CachedMapping,
  ttl?: number
): Promise<void> => {
  await redisClient.set(key, JSON.stringify(data), {
    EX: ttl ?? CACHE_EXPIRATION_TIME,
  });
};

export const getDataFromRedis = async (key: string) => {
  const cachedData = await redisClient.get(key);

  // Check Redis cache
  if (cachedData && Buffer.isBuffer(cachedData)) {
    const decompressed = await gunzipAsync(cachedData);
    return decompressed;
  }

  return null;
};

export const setDataInRedis = async (
  key: string,
  data: {
    status: string;
    data: object | null;
    message?: string;
  }
) => {
  // Compress with Gzip
  const jsonString = JSON.stringify(data, null, 0); // No whitespace
  const compressed = await gzipAsync(jsonString, { level: 6 }); // Balanced compression

  await redisClient.set(key, compressed, {
    EX: CACHE_EXPIRATION_TIME,
  });
};

// Encode cache key to Base64
export const encodeCacheKey = (key: string): string => {
  return Buffer.from(key).toString("base64");
};

// Decode cache key from Base64 (for debugging or logging)
export const decodeCacheKey = (encodedKey: string): string => {
  return Buffer.from(encodedKey, "base64").toString();
};

const ENCRYPTION_KEY =
  process.env.CACHE_ENCRYPTION_KEY || randomBytes(32).toString("hex");
const IV_LENGTH = 16;

export const encryptCacheKey = (key: string): string => {
  const compressed = gzipSync(key, { level: 6 }); // Compress key
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(
    "aes-256-ctr",
    Buffer.from(ENCRYPTION_KEY, "hex"),
    iv
  );
  const encrypted = Buffer.concat([cipher.update(compressed), cipher.final()]);
  return Buffer.concat([iv, encrypted]).toString("base64");
};

export const decryptCacheKey = (encryptedKey: string): string => {
  try {
    const buffer = Buffer.from(encryptedKey, "base64");
    const iv = buffer.subarray(0, IV_LENGTH);
    const encrypted = buffer.subarray(IV_LENGTH);
    const decipher = createDecipheriv(
      "aes-256-ctr",
      Buffer.from(ENCRYPTION_KEY, "hex"),
      iv
    );
    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);
    return decrypted.toString();
  } catch (error) {
    console.error("Error decrypting cache key:", error);
    return "";
  }
};

async function deleteAllKeysExcept(excludedKeys: string[] = []) {
  try {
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

export { gzipAsync, gunzipAsync, deleteAllKeysExcept };
