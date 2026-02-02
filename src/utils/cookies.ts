import { NextResponse } from "next/server";
import { cookies, headers } from "next/headers";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import { currencyConfig } from "./validation";
import { Store } from "@/types/common.types";
import { getStoreConfigurations, isProduction } from "./helpers";

interface CookieOptions {
  path?: string;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "Strict" | "Lax" | "None";
  domain?: string;
  maxAge?: number;
  expires?: Date | string;
  priority?: "Low" | "Medium" | "High";
}

// Helper function to set cookies
export function setCookies(response: NextResponse, key: string, value: string) {
  response.cookies.set(key, value, {
    httpOnly: true,
    path: "/",
    secure: isProduction(),
  });
  setClientCookies(response, key, value);

  return response;
}

// Helper function to get from cookies
export async function getCookie(name: string) {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(name);
  return cookie?.value;
}

export function setClientCookies(
  response: NextResponse,
  name: string,
  value: number | string,
  days: number = 365,
  options: CookieOptions = {}
) {
  const { path = "/", httpOnly = true, ...rest } = options;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const restParams = Object.entries(rest)
    .map(([k, v]) => k + "=" + v)
    .join("; ");
  const cookie = [
    `${name}=${value}`,
    `Path=${path}`,
    `HttpOnly=${httpOnly}`,
    `Expires=${expires}`,
    restParams,
  ]
    .filter(Boolean)
    .join("; ");
  response.headers.set(name, cookie);

  return response;
}

export async function fetchStoreDetailsFromCookies(): Promise<Store | null> {
  //TODO: Remove this once we have a proper way to store store details in cookies
  // try {
  //   const storeDetailsCookie = await getCookie("STORE_DETAILS");
  //   if (storeDetailsCookie) {
  //     const parsed = JSON.parse(storeDetailsCookie);
  //     if (
  //       typeof parsed === "object" &&
  //       parsed !== null &&
  //       typeof parsed.storeId === "number"
  //     ) {
  //       return parsed as Store;
  //     }
  //   }
  // } catch (error) {
  //   console.error("Error parsing STORE_DETAILS cookie:", error);
  // }

  // Fallback: Determine store the same way middleware does (for first page load)
  try {
    const headersList = await headers();
    const hostName = headersList.get("host") || headersList.get("x-forwarded-host");

    if (!hostName) {
      return null;
    }

    // Normalize hostname by removing www. prefix (same as middleware)
    const normalizedHostName = hostName.replace(/^www\./, "");
    const stores = getStoreConfigurations() ?? [];

    // Find store by hostname (same logic as middleware)
    const matchedStores = stores.filter((store: Store) => {
      return store.url === normalizedHostName;
    });

    if (matchedStores.length > 0) {
      // Get the pathname from headers if available, otherwise use first store
      const pathname = headersList.get("x-current-path") || "";
      const firstPathName = pathname.split("/")[1];

      if (firstPathName) {
        const correctStore = matchedStores.find((store: Store) => {
          return store.storeCode === firstPathName;
        });
        return correctStore || matchedStores[0];
      }

      return matchedStores[0];
    }
  } catch (error) {
    console.error("Error getting store details with fallback:", error);
  }

  return null;
}

export async function fetchCurrentCurrencyFromCookies(): Promise<string> {
  const currentCurrencyCookie = await getCookie("CURRENT_CURRENCY");
  return currentCurrencyCookie ?? currencyConfig.default;
}

export async function fetchCurrentCustomerGroupIdFromCookies(): Promise<number> {
  const currentCustomerGroupIdCookie = parseInt(
    (await cookies()).get(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID)?.value ??
      NOT_LOGGED_IN_CUSTOMER_GROUP_ID.toString()
  );

  return currentCustomerGroupIdCookie;
}
