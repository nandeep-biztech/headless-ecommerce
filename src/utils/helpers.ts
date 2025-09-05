import { AccountAPI, ApiResponse, WidgetAPI } from "headless-api-wrapper-types";
import { Store } from "@/types/common.types";
import { ROUTES } from "@/constants/route";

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
  return typeof window !== "undefined" && window.innerWidth < 1024;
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

// Enhanced function to parse and extract all attributes from script and link tags
export const parseTags = (htmlString: string) => {
  const scriptRegex = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
  const linkRegex = /<link\b[^>]*>/gi;

  const scripts = htmlString.match(scriptRegex) || [];
  const links = htmlString.match(linkRegex) || [];

  return { scripts, links };
};

// Valid HTML attributes for script and link tags
const VALID_SCRIPT_ATTRIBUTES = new Set([
  "src",
  "type",
  "async",
  "defer",
  "crossorigin",
  "integrity",
  "nonce",
  "referrerpolicy",
  "id",
  "class",
]);

const VALID_LINK_ATTRIBUTES = new Set([
  "href",
  "rel",
  "type",
  "media",
  "sizes",
  "integrity",
  "crossorigin",
  "hreflang",
  "id",
  "class",
]);

// Extract and validate attributes from an HTML tag
export const extractAttributes = (
  tag: string,
  tagType: "script" | "link" = "script"
) => {
  const attributes: Record<string, string> = {};
  const validAttributes =
    tagType === "script" ? VALID_SCRIPT_ATTRIBUTES : VALID_LINK_ATTRIBUTES;

  // Enhanced regex to match all attribute patterns: key="value", key='value', key=value, or standalone attributes
  const attributeRegex =
    /(\w+)\s*=\s*["']([^"']*)["']|(\w+)\s*=\s*([^\s>]+)|(\w+)(?=\s|>)/g;
  let match;

  while ((match = attributeRegex.exec(tag)) !== null) {
    const key = match[1] || match[3] || match[5];
    const value = match[2] || match[4] || "";

    if (key && validAttributes.has(key.toLowerCase())) {
      // Keep the original value as is, only filter valid attributes
      if (value || key === "async" || key === "defer") {
        attributes[key.toLowerCase()] = value || "true";
      }
    }
  }

  return attributes;
};

// Parse script tag and extract all attributes and content
export const parseScriptTag = (scriptTag: string) => {
  const attributes = extractAttributes(scriptTag, "script");

  // Extract script content (text between <script> and </script>)
  const contentMatch = scriptTag.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  const content = contentMatch ? contentMatch[1].trim() : "";

  return {
    attributes,
    content,
    originalTag: scriptTag,
  };
};

// Parse link tag and extract all attributes
export const parseLinkTag = (linkTag: string) => {
  const attributes = extractAttributes(linkTag, "link");

  return {
    attributes,
    originalTag: linkTag,
  };
};

// Get store configurations from environment variables
export const getStoreConfigurations = () => {
  try {
    const storeDetails = process.env.STORE_DETAILS;
    if (!storeDetails) {
      console.warn("STORE_DETAILS environment variable is not set");
      return null;
    }

    return JSON.parse(storeDetails);
  } catch (error) {
    console.error("Error parsing STORE_DETAILS:", error);
    return null;
  }
};

// Generate href URL for language selection based on store configuration
export const generateProductLink = (urlKey: string, storeURL: string) => {
  return `${storeURL}${generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
    urlKey: urlKey,
  })}`;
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
    actualPath = currentPathname.replace(/^\/[a-z]{2}/, "");
  }

  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
  const storeURL = `${protocol}://${selectedStoreConfig.url}`;

  if (selectedStoreConfig?.withCode === true) {
    return `${storeURL}/${selectedStoreConfig.storeCode}${actualPath}`;
  } else {
    return `${storeURL}${actualPath}`;
  }
};
