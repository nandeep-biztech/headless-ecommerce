import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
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
    NOT_LOGGED_IN_CUSTOMER_GROUP_ID;

  const storeIdentifier = `${storeDetails.storeId}-${customerGroupId}`;

  return {
    cacheKey: `${cacheTitle}-${storeIdentifier}`,
    tags: [`${tagsTitle}-${storeIdentifier}`],
    storeId: storeDetails.storeId,
  };
};
