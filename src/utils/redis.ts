import { createClient } from "redis";
import { generateToken } from "./generateToken";

const REDIS_TOKEN_KEY = "magento_access_token";
const REDIS_TOKEN_EXPIRY_KEY = "magento_token_expiry";
const redisClient = createClient({ url: "redis://localhost:6379" });
redisClient.connect();

// Fetch token from Redis
export const getTokenFromRedis = async () => {
    return await redisClient.get(REDIS_TOKEN_KEY);
};

// Save token to Redis with expiry
export const saveTokenToRedis = async (token: string, expiryInSeconds: number) => {
    await redisClient.set(REDIS_TOKEN_KEY, token, {
        EX: expiryInSeconds,
    });
    await redisClient.set(REDIS_TOKEN_EXPIRY_KEY, Date.now() + expiryInSeconds * 1000);
};

// Fetch token expiry time from Redis
export const getTokenExpiryFromRedis = async () => {
    const expiry = await redisClient.get(REDIS_TOKEN_EXPIRY_KEY);
    return expiry ? parseInt(expiry, 10) : null;
};

// Generate a new token
export const fetchToken = async () => {
    try {
        // fetch token from magento
        const token = await generateToken();
        const expiryInSeconds = 3600;
        await saveTokenToRedis(token, expiryInSeconds);

        return token;
    } catch (error) {
        console.error("Error generating token:", error);
        throw error;
    }
};

// Ensure valid token is available
export const ensureValidToken = async () => {
    const tokenExpiry = await getTokenExpiryFromRedis();

    if (!tokenExpiry || Date.now() >= tokenExpiry) {
        return await fetchToken();
    }

    return await getTokenFromRedis();
};