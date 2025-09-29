import { headers } from "next/headers";
import { fetchStoreDetailsFromCookies } from "./cookies";
import { isProduction } from "./helpers";

export const getCurrentStoreURL = async () => {
  const currentStoreDetails = await fetchStoreDetailsFromCookies();
  let storeURL = "/";
  if (currentStoreDetails) {
    const protocol = isProduction() ? "https" : "http";
    storeURL = `${protocol}://${currentStoreDetails.url}`;
    storeURL += currentStoreDetails.withCode
      ? `/${currentStoreDetails.storeCode}`
      : "";
  }

  return storeURL;
};

export const getCurrentStoreDetails = async () => {
  return await fetchStoreDetailsFromCookies();
};
export const isPrintingRoute = async () => {
  const headersList = await headers();
  const currentPath = headersList.get("x-current-path") ?? "";

  return currentPath.includes("/print") && (currentPath.includes("/orders") || currentPath.includes("/quotes"));
};
