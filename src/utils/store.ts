import { headers } from "next/headers";
import { fetchStoreDetailsFromCookies } from "./cookies";

export const getCurrentStoreURL = async () => {
  const currentStoreDetails = await fetchStoreDetailsFromCookies();
  let storeURL = "/";
  if (currentStoreDetails) {
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    storeURL = `${protocol}://${currentStoreDetails.url}`;
    storeURL += currentStoreDetails.withCode
      ? `/${currentStoreDetails.localeCode}`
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
