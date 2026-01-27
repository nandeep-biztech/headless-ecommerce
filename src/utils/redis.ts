import { createClient } from "redis";
import { generateToken } from "./generateToken";

const REDIS_TOKEN_KEY = "access_token";
const redisClient = createClient({ url: process.env.REDIS_URL });
redisClient.connect();

// Promise cache to prevent concurrent token generation
let tokenGenerationPromise: Promise<string> | null = null;

// Fetch token from Redis
export const getTokenFromRedis = async () => {
  return await redisClient.get(REDIS_TOKEN_KEY);
};

// Save token to Redis
export const saveTokenToRedis = async (token: string) => {
  await redisClient.set(REDIS_TOKEN_KEY, token);
};

// Generate a new token
export const fetchToken = async () => {
  try {
    const token = await generateToken();
    if (!token) {
      throw new Error("Failed to generate token: token is empty");
    }
    await saveTokenToRedis(token);
    return token;
  } catch (error) {
    console.error("Error generating token:", error);
    throw error;
  }
};

// Clear token from Redis to force regeneration
export const clearTokenFromRedis = async (): Promise<void> => {
  try {
    await redisClient.del(REDIS_TOKEN_KEY);
    // Don't clear tokenGenerationPromise here - let it be managed by ensureValidToken
    // This preserves the mutex when forceRegenerateToken is called concurrently
  } catch (error) {
    console.error("Error clearing token from Redis:", error);
  }
};

// Force regenerate token by clearing cache and generating new one
// Uses mutex to prevent concurrent regenerations
export const forceRegenerateToken = async (): Promise<string> => {
  // If there's already a token generation in progress, wait for it instead of starting a new one
  if (tokenGenerationPromise) {
    try {
      // Wait for the existing generation to complete and return that token
      return await tokenGenerationPromise;
    } catch {
      // If the previous generation failed, clear and try again
      tokenGenerationPromise = null;
    }
  }

  // Clear token and generate new one (ensureValidToken will use mutex)
  await clearTokenFromRedis();
  return await ensureValidToken();
};

// Ensure valid token is available with mutex protection
export const ensureValidToken = async (): Promise<string> => {
  // Check if token exists
  const currentToken = await getTokenFromRedis();

  // If token exists, return it
  if (currentToken) {
    return currentToken;
  }

  // If there's already a token generation in progress, wait for it
  if (tokenGenerationPromise) {
    try {
      return await tokenGenerationPromise;
    } catch {
      // If the previous generation failed, clear the promise and try again
      tokenGenerationPromise = null;
      // Fall through to generate a new token
    }
  }

  // Create a new token generation promise
  tokenGenerationPromise = (async () => {
    try {
      const token = await fetchToken();
      return token;
    } finally {
      // Clear the promise after generation completes (success or failure)
      tokenGenerationPromise = null;
    }
  })();

  return await tokenGenerationPromise;
};