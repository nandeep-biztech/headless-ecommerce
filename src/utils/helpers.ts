import { AccountAPI, ApiResponse } from "headless-api-wrapper-types";
import padStart from "lodash/padStart";

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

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
