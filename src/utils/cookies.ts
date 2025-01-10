import { NextResponse } from "next/server";
import { cookies } from "next/headers";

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

type StoreDetails = {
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
    secure: true,
  });
  setClientCookies(response, key, value);

  return response;
}

// Helper function to get from cookies
export function getCookie(name: string) {
  const cookieStore = cookies();
  const cookie = cookieStore.get(name);
  return cookie?.value;
}

export function setClientCookies(
  response: NextResponse,
  name: string,
  value: number | string,
  days: number = 5,
  options: CookieOptions = {}
) {
  const { path = "/", httpOnly = true, ...rest } = options;
  const expires = new Date();
  expires.setDate(expires.getDate() + days);
  const restParams = Object.entries(rest)
    .map(([k, v]) => k + "=" + v)
    .join("; ");
  const cookieParts = [
    `${name}=${value}`,
    path && `Path=${path}`, // Include only if `path` is provided
    httpOnly && `HttpOnly`, // HttpOnly doesn't require `=true`
    expires && `Expires=${expires}`, // Include only if `expires` is valid
    restParams, // Any additional cookie attributes
  ]
    .filter(Boolean)
    .join("; ");

  response.headers.append("Set-Cookie", cookieParts);

  return response;
}

export function fetchStoreDetailsFromCookies(): StoreDetails | null {
  try {
    const storeDetailsCookie = getCookie("STORE_DETAILS");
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
