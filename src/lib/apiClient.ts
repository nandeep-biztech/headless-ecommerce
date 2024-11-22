import { createApiClient, createApiClientWithoutAuth } from "headless-api-wrapper";

const API_TOKEN = process.env.API_TOKEN;
const API_URL = process.env.API_URL;

if (!API_TOKEN || !API_URL) {
  throw new Error(
    "API_TOKEN and API_URL must be defined in the environment variables"
  );
}

const client = createApiClient(API_TOKEN, API_URL);

export default client;

export const clientWithoutToken = createApiClientWithoutAuth(API_URL);