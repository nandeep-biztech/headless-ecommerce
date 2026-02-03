import { AccountAPI, ApiResponse, WidgetAPI } from "headless-api-wrapper-types";
import { Store } from "@/types/common.types";
import { ROUTES } from "@/constants/route";

/**
 * Parse various date formats and convert to ISO 8601 string
 * @param dateString - The date string to parse
 * @returns ISO 8601 formatted date string or current date if parsing fails
 */
export const parseDateToISO = (
  dateString: string | null | undefined
): string => {
  if (!dateString) return new Date().toISOString();

  try {
    // Handle common date formats
    let parsedDate: Date;

    // Try direct parsing first
    parsedDate = new Date(dateString);

    // If invalid, try to clean and parse common formats
    if (isNaN(parsedDate.getTime())) {
      // Handle formats like "14 july 2025", "14 July 2025", etc.
      const cleanedDate = dateString
        .toLowerCase()
        .replace(/\b(jan|january)\b/g, "01")
        .replace(/\b(feb|february)\b/g, "02")
        .replace(/\b(mar|march)\b/g, "03")
        .replace(/\b(apr|april)\b/g, "04")
        .replace(/\b(may)\b/g, "05")
        .replace(/\b(jun|june)\b/g, "06")
        .replace(/\b(jul|july)\b/g, "07")
        .replace(/\b(aug|august)\b/g, "08")
        .replace(/\b(sep|september)\b/g, "09")
        .replace(/\b(oct|october)\b/g, "10")
        .replace(/\b(nov|november)\b/g, "11")
        .replace(/\b(dec|december)\b/g, "12")
        .replace(/\s+/g, " ")
        .trim();

      parsedDate = new Date(cleanedDate);
    }

    // If still invalid, return current date
    if (isNaN(parsedDate.getTime())) {
      return new Date().toISOString();
    }

    // Double-check before calling toISOString
    try {
      return parsedDate.toISOString();
    } catch {
      return new Date().toISOString();
    }
  } catch {
    return new Date().toISOString();
  }
};

/**
 * Get the current Node.js environment
 * @returns The current environment ('development', 'production', 'test', etc.)
 */
export const getEnvironment = (): string => {
  return process.env.NODE_ENV || "development";
};

/**
 * Check if the current environment is development
 * @returns True if the environment is development
 */
export const isDevelopment = (): boolean => {
  return getEnvironment() === "development";
};

/**
 * Check if the current environment is production
 * @returns True if the environment is production
 */
export const isProduction = (): boolean => {
  return getEnvironment() === "production";
};

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const formatDate = (
  dateString: string | undefined | null,
  format: string = "DD MMM, YYYY"
): string => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "N/A";

  const day = date.getDate().toString().padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" });
  const fullMonth = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const amPm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 24-hour to 12-hour format

  return format
    .replace("DD", day)
    .replace("MMMM", fullMonth)
    .replace("MMM", month)
    .replace("YYYY", year.toString())
    .replace("hh", hours.toString().padStart(2, "0"))
    .replace("mm", minutes)
    .replace("A", amPm);
};

// Helper function to generate a random UUID
export const generateUUID = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const generateRoute = (
  url: string,
  replacements: { [key: string]: string | number }
) => {
  for (const placeholder in replacements) {
    if (replacements[placeholder]) {
      const regex = new RegExp("\\{" + placeholder + "\\}", "g");
      url = url.replace(regex, replacements[placeholder].toString());
    } else {
      const regex = new RegExp("\\{" + placeholder + "\\}", "g");
      url = url.replace(regex, ""); // Remove the placeholder if no replacement is found
    }
  }
  return url;
};

export const toCamelCase = (str: string) => {
  return str
    .replace(/[-\s]+/g, " ") // Remove dashes and replace with space
    .replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) =>
      index === 0 ? match.toLowerCase() : match.toUpperCase()
    )
    .replace(/\s+/g, "");
};

export const getFilteredAddress = (address: AccountAPI.Address) => {
  const {
    region,
    regionId,
    countryId,
    street,
    postcode,
    city,
    telephone,
    firstName,
    lastName,
    addressId,
  } = address;

  return {
    addressId: addressId ? Number(addressId) : 0,
    firstName: firstName || "",
    lastName: lastName || "",
    region,
    regionId: regionId ? Number(regionId) : 0,
    countryId,
    street,
    postcode,
    city,
    telephone,
  };
};

export const getAddressForCart = (address: AccountAPI.Address) => {
  const {
    region,
    regionId,
    countryId,
    street,
    postcode,
    city,
    telephone,
    firstName,
    lastName,
  } = address;

  return {
    firstName: firstName || "",
    lastName: lastName || "",
    region,
    regionId: regionId ? Number(regionId) : 0,
    countryId,
    street,
    postcode,
    city,
    telephone,
  };
};

export const isMobile = () => {
  return typeof window !== "undefined" && window.innerWidth < 768;
};

export const isTablet = () => {
  return typeof window !== "undefined" && window.innerWidth < 1281;
};

export const isDesktop = () => {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
};

export const stripHtml = (html: string | undefined | null): string => {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "");
};

export const isCartExpired = <T>(response: ApiResponse<T>): boolean => {
  return (
    response.status === "failure" && response.message === "cart_id_not_found"
  );
};

export function getCartNotFoundResponse<T>() {
  return {
    status: "failure",
    message: "cart_id_not_found",
    data: null,
  } as T;
}

export function getQuoteNotFoundResponse<T>() {
  return {
    status: "failure",
    message: "quote_id_not_found",
    data: null,
  } as T;
}

// Helper function to normalize object property names by trimming whitespace
const normalizePropertyNames = (obj: unknown): unknown => {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(normalizePropertyNames);
  }

  if (typeof obj === "object") {
    const normalized: Record<string, unknown> = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const trimmedKey = key.trim();
        const value = (obj as Record<string, unknown>)[key];
        normalized[trimmedKey] = normalizePropertyNames(value);
      }
    }
    return normalized;
  }

  return obj;
};

// Get store configurations from environment variables
export const getStoreConfigurations = () => {
  try {
    const storeDetails = process.env.STORE_DETAILS;
    if (!storeDetails) {
      console.warn("STORE_DETAILS environment variable is not set");
      return [];
    }

    const parsed = JSON.parse(storeDetails);
    // Normalize property names to remove trailing/leading whitespace
    return normalizePropertyNames(parsed) as Store[];
  } catch (error) {
    console.error("Error parsing STORE_DETAILS:", error);
    return [];
  }
};

/**
 * Convert locale format from underscore to hyphen for BCP 47 compliance
 * @param locale - The locale string to convert (e.g., "en_US" -> "en-US")
 * @returns BCP 47 compliant locale string
 */
export const convertLocaleToBCP47 = (locale: string): string => {
  if (!locale) return "en";

  // Convert underscore to hyphen for BCP 47 compliance
  return locale.replace(/_/g, "-");
};

/**
 * Extract language code from locale string (handles both underscore and hyphen formats)
 * @param locale - The locale string (e.g., "en_US", "en-US", "en", "fr_CA")
 * @param fallback - Fallback language code if locale is invalid (default: "en")
 * @returns Language code (e.g., "en", "fr")
 */
export const extractLanguageCode = (
  locale: string | null | undefined,
  fallback: string = "en"
): string => {
  if (!locale || typeof locale !== "string" || locale.trim() === "") {
    return fallback;
  }

  // Handle both underscore and hyphen separators (e.g., "en_US" or "en-US")
  const languageCode = locale.split(/[_-]/)[0]?.toLowerCase();

  // Return language code if valid, otherwise fallback
  return languageCode && languageCode.length >= 2 ? languageCode : fallback;
};

// Generate href URL for language selection based on store configuration
export const generateProductLink = (urlKey: string, storeURL: string) => {
  return `${storeURL}${decodeURIComponent(
    generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
      urlKey: urlKey,
    })
  )}`;
};

export const generateLanguageHref = (
  item: WidgetAPI.LanguageAvailable,
  currentPathname: string = "",
  currentStoreDetails: Store | null = null,
  storeConfigurations: Store[] = []
) => {
  const selectedStoreConfig = storeConfigurations?.find(
    (config: Store) =>
      config.storeCode === item.storeCode &&
      config.localeCode === item.localeCode &&
      config.storeId === item.storeId
  );

  // Handle case where selectedStoreConfig is not found
  if (!selectedStoreConfig) {
    console.warn(`Store configuration not found for item:`, item);
    return currentPathname || "/";
  }

  let actualPath = currentPathname;
  if (currentStoreDetails?.withCode === true) {
    actualPath = currentPathname.replace(/^\/[a-z]+(_[a-z]+)*/, "");
  }

  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
  // Defensive coding: handle both normalized and non-normalized property names
  const url = selectedStoreConfig.url || (selectedStoreConfig as Record<string, unknown>)["url "];
  if (!url || typeof url !== "string") {
    console.error("Store URL not found in selectedStoreConfig:", selectedStoreConfig);
    return currentPathname || "/";
  }
  const storeURL = `${protocol}://${url}`;


  if (selectedStoreConfig?.withCode === true) {
    return `${storeURL}/${selectedStoreConfig.storeCode}${actualPath}`;
  } else {
    return `${storeURL}${actualPath}`;
  }
};

export function extractFirstImageUrl(
  html: string,
  isMobile: boolean
): string | null {
  const attr = isMobile ? "data-mobile" : "data-desktop";
  const regex = new RegExp(`<img[^>]+${attr}=["']?([^"'>\\s]+)`, "i");
  const match = html.match(regex);
  return match ? match[1] : null;
}
