"use server";

import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { cookies, headers } from "next/headers";
import { parse } from "tldts";
import { isProduction } from "@/utils/helpers";

function shouldSetDomain(domain: string | null | undefined, host: string | null | undefined) {
  if (!domain || !host) return false;
  const lower = domain.toLowerCase();
  // Don't set cookie domain for delegated/public hosts like vercel.app or localhost or IP addresses
  if (lower.endsWith(".vercel.app") || lower === "vercel.app") return false;
  if (host === "localhost" || host?.startsWith("127.") || host?.match(/^\d+\.\d+\.\d+\.\d+$/)) return false;
  return true;
}

export async function getCartIdFromCookie(): Promise<string | undefined> {
  return (await cookies()).get(COOKIE_STORAGE_KEY.CART_ID)?.value;
}

export async function getQuoteIdFromCookie(): Promise<string | undefined> {
  return (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
}

export async function createCartCookie(cartId: string) {
  const headerList = await headers();
  const host = headerList.get("host");
  const options = {
    secure: isProduction(),
    path: "/",
    name: COOKIE_STORAGE_KEY.CART_ID,
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    // default to same-site semantics for now (reduces cross-site restrictions)
    sameSite: "lax" as const,
  };

  if (host !== null) {
    const { domain } = parse(host);
    const useDomain = shouldSetDomain(domain, host);
    if (useDomain) {
      // set cookie for the domain (custom domains only)
      (await cookies()).set({
        ...options,
        value: cartId,
        domain: domain || host,
      });
    } else {
      // safer: don't set domain (falls back to host-only cookie)
      // Keep same-site semantics for host-only cookie (sameSite: 'lax')
      (await cookies()).set({
        ...options,
        value: cartId,
      });
    }
  } else {
    (await cookies()).set({
      ...options,
      value: cartId,
    });
  }
}

export async function createAuthTokenCookie(
  accessToken: string,
  expires: Date
) {
  const headerList = await headers();
  const host = headerList.get("host");
  const options = {
    secure: isProduction(),
    path: "/",
    name: COOKIE_STORAGE_KEY.AUTH_TOKEN,
    expires: expires,
  };

  if (host !== null) {
    const { domain } = parse(host);
    (await cookies()).set({
      ...options,
      value: accessToken,
      domain: domain || host,
    });
  } else {
    (await cookies()).set({
      ...options,
      value: accessToken,
    });
  }
}

export async function deleteCartCookie() {
  const headerList = await headers();
  const host = headerList.get("host");
  if (host !== null) {
    const { domain } = parse(host);
    (await cookies()).delete({
      name: COOKIE_STORAGE_KEY.CART_ID,
      domain: domain || host,
      maxAge: 0,
    });
  } else {
    (await cookies()).delete(COOKIE_STORAGE_KEY.CART_ID);
  }
}

export async function deleteAuthTokenCookie() {
  const headerList = await headers();
  const host = headerList.get("host");
  if (host !== null) {
    const { domain } = parse(host);
    (await cookies()).delete({
      name: COOKIE_STORAGE_KEY.AUTH_TOKEN,
      domain: domain || host,
      maxAge: 0,
    });
    (await cookies()).delete({
      name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
      domain: domain || host,
      maxAge: 0,
    });
  } else {
    (await cookies()).delete(COOKIE_STORAGE_KEY.CART_ID);
  }
}
