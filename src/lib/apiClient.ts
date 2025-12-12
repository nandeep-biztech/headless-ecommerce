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
import routes from "headless-artist-marketplace/routes";
import {
  ArtistApi,
  ArtworkApi,
  BrandApi,
} from "headless-artist-marketplace/apis";

const API_URL = process.env.API_URL ?? "";
async function createApiClientInstance() {
  const API_TOKEN = await ensureValidToken();

  if (!API_TOKEN || !API_URL) {
    throw new Error(
      "API_TOKEN and API_URL must be defined in the environment variables"
    );
  }

  const client = createApiClient(API_TOKEN, API_URL);
  client.setExternalRoutes(routes);
  client.setExternalApis({
    artist: ArtistApi,
    artwork: ArtworkApi,
    brand: BrandApi,
  });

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
