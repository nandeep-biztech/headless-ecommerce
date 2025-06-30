import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  COOKIE_STORAGE_KEY,
  NOT_LOGGED_IN_CUSTOMER_GROUP_ID,
} from "@/constants/customer";
import { currencyConfig } from "./validation";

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

export type StoreDetails = {
  url: string;
  localeCode: string;
  storeId: number;
  withCode: boolean;
};

// Helper function to set cookies
export function setCookies(response: NextResponse, key: string, value: string) {
  response.cookies.set(key, value, {
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV == "production" ? true : false,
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

export async function fetchStoreDetailsFromCookies(): Promise<StoreDetails | null> {
  try {
    const storeDetailsCookie = await getCookie("STORE_DETAILS");
    if (!storeDetailsCookie) return null;
    const parsed = JSON.parse(storeDetailsCookie);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof parsed.storeId === "number"
    ) {
      return parsed as StoreDetails;
    }
  } catch (error) {
    console.error("Error parsing STORE_DETAILS cookie:", error);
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
