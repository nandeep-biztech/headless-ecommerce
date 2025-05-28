import { headers } from "next/headers";
import { fetchStoreDetailsFromCookies } from "./cookies";

export const getCurrentStoreURL = () => {
  const currentStoreDetails = fetchStoreDetailsFromCookies();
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

export const getCurrentStoreDetails = () => {
  return fetchStoreDetailsFromCookies();
};
export const isPrintingRoute = () => {
  const headersList = headers();
  const currentPath = headersList.get("x-current-path") ?? "";

  return currentPath.includes("/print") && (currentPath.includes("/orders") || currentPath.includes("/quotes"));
};
