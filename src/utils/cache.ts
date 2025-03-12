import { COOKIE_STORAGE_KEY, CUSTOMER_GROUPS } from "@/constants/customer";
import { fetchStoreDetailsFromCookies } from "./cookies";
import { cookies } from "next/headers";

interface CacheConfig {
  cacheTitle?: string;
  tagsTitle?: string;
}

export const getCacheConfig = ({ cacheTitle, tagsTitle }: CacheConfig = {}) => {
  const storeDetails = fetchStoreDetailsFromCookies() ?? { storeId: "default" };
  const customerGroupId =
    cookies().get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID)?.value ??
    CUSTOMER_GROUPS.NOT_LOGGED_IN;

  const storeIdentifier = `${storeDetails.storeId}-${customerGroupId}`;

  return {
    cacheKey: `${cacheTitle}-${storeIdentifier}`,
    tags: [`${tagsTitle}-${storeIdentifier}`],
    storeId: storeDetails.storeId,
  };
};
