import { createClient } from "redis";
import { generateToken } from "./generateToken";

const REDIS_TOKEN_KEY = "access_token";
const REDIS_TOKEN_EXPIRY_KEY = "token_expiry";
const redisClient = createClient({ url: process.env.REDIS_URL });
redisClient.connect();

// Fetch token from Redis
export const getTokenFromRedis = async () => {
    return await redisClient.get(REDIS_TOKEN_KEY);
};

// Save token to Redis with expiry
export const saveTokenToRedis = async (token: string) => {
    const tokenExpiry = parseInt(process.env.REDIS_TOKEN_EXPIRY ?? "3600", 10);
    await redisClient.set(REDIS_TOKEN_KEY, token, {
        EX: tokenExpiry,
    });
    await redisClient.set(REDIS_TOKEN_EXPIRY_KEY, Date.now() + tokenExpiry * 1000);
};

// Fetch token expiry time from Redis
export const getTokenExpiryFromRedis = async () => {
    const expiry = await redisClient.get(REDIS_TOKEN_EXPIRY_KEY);
    return expiry ? parseInt(expiry, 10) : null;
};

// Generate a new token
export const fetchToken = async () => {
    try {
        const token = await generateToken();
        await saveTokenToRedis(token);

        return token;
    } catch (error) {
        console.error("Error generating token:", error);
        throw error;
    }
};

// Ensure valid token is available
export const ensureValidToken = async () => {
    console.log("ensureValidToken");
    const tokenExpiry = await getTokenExpiryFromRedis();

    if (!tokenExpiry || Date.now() >= tokenExpiry) {
        return await fetchToken();
    }

    return await getTokenFromRedis();
};