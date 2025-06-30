"use server";

import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import { cookies, headers } from "next/headers";
import { parse } from "tldts";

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
    secure: process.env.NODE_ENV == "production" ? true : false,
    path: "/",
    name: COOKIE_STORAGE_KEY.CART_ID,
    maxAge: 60 * 60 * 24 * 365,
  };

  if (host !== null) {
    const { domain } = parse(host);
    (await cookies()).set({
      ...options,
      value: cartId,
      domain: domain || host,
    });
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
    secure: process.env.NODE_ENV == "production" ? true : false,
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
