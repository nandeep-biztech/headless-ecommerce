import { fetchStoreDetailsFromCookies } from "@/utils/cookies";
import { ensureValidToken } from "@/utils/redis";
import {
  createApiClient,
  createApiClientWithoutAuth,
} from "headless-api-wrapper";

const API_URL = process.env.API_URL ?? "";
async function createApiClientInstance() {
  const API_TOKEN = await ensureValidToken();

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const client = createApiClient(API_TOKEN, API_URL);

  const storeDetails = fetchStoreDetailsFromCookies();
  if (storeDetails) {
    client.setGlobalData({ storeId: storeDetails.storeId });
  }

  return client;
}

export default createApiClientInstance;

export const clientWithoutToken = createApiClientWithoutAuth(API_URL);
