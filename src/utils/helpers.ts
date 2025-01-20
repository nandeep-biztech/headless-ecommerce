import { fetchStoreDetailsFromCookies } from "./cookies";
import padStart from "lodash/padStart";

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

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

export const formatDate = (
  dateString: string | undefined | null,
  format: string = "DD MMM, YYYY"
): string => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "N/A";

  const day = padStart(date.getDate().toString(), 2, "0");
  const month = date.toLocaleString("en-US", { month: "short" });
  const fullMonth = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  return format
    .replace("DD", day)
    .replace("MMM", month)
    .replace("MMMM", fullMonth)
    .replace("YYYY", year.toString());
};
