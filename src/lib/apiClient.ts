import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";
import { ensureValidToken } from "@/utils/redis";
import {
  createApiClient,
  createApiClientWithoutAuth,
} from "headless-api-wrapper";
import { cookies } from "next/headers";

const API_URL = process.env.API_URL ?? "";
async function createApiClientInstance() {
  const API_TOKEN = await ensureValidToken();
  console.log("API_TOKEN", API_TOKEN);

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const client = createApiClient(API_TOKEN, API_URL);

  const storeDetails = await fetchStoreDetailsFromCookies();
  if (storeDetails) {
    client.setGlobalData({ storeId: storeDetails.storeId });
  }
  const currency = await fetchCurrentCurrencyFromCookies();
  client.setGlobalData({ currencyCode: currency });

  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  client.setGlobalData({ customerGroupId });

  const customerToken = (await cookies()).get(
    COOKIE_STORAGE_KEY.AUTH_TOKEN
  )?.value;
  if (customerToken) {
    client.setGlobalHeaders({ CustomerToken: `Bearer ${customerToken}` });
  }

  return client;
}

export async function createCustomerClientInstance() {
  const API_TOKEN = await ensureValidToken();
  console.log("API_TOKEN", API_TOKEN);

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const customerToken = (await cookies()).get(
    COOKIE_STORAGE_KEY.AUTH_TOKEN
  )?.value;
  if (!customerToken) {
    return null;
  }

  const client = createApiClient(API_TOKEN, API_URL);
  client.setGlobalHeaders({ CustomerToken: `Bearer ${customerToken}` });

  const storeDetails = await fetchStoreDetailsFromCookies();
  if (storeDetails) {
    client.setGlobalData({ storeId: storeDetails.storeId });
  }
  const currency = await fetchCurrentCurrencyFromCookies();
  client.setGlobalData({ currencyCode: currency });

  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  client.setGlobalData({ customerGroupId });

  return client;
}

export default createApiClientInstance;

export const clientWithoutToken = createApiClientWithoutAuth(API_URL);
