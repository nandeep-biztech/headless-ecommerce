import { fetchStoreDetailsFromCookies } from "./cookies";

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getCurrentStoreURL = () => {
  const currentStoreDetails = fetchStoreDetailsFromCookies();
  let storeURL = "";
  if (currentStoreDetails) {
    storeURL = "https://" + currentStoreDetails.url + "/";
    storeURL += (currentStoreDetails.withCode) ? currentStoreDetails.localeCode : "";
  }

  return storeURL;
}