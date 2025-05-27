"use server";

import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import client from "@/lib/apiClient";
import { QuoteAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";

export async function setQuoteCookie(id: string) {
  const hours = 8;
  const expiryDate = new Date();
  expiryDate.setHours(expiryDate.getHours() + hours);
  (await cookies()).set({
    name: COOKIE_STORAGE_KEY.QUOTE_ID,
    value: id,
    httpOnly: true,
    secure: process.env.NODE_ENV == "production" ? true : false,
    expires: expiryDate,
  });
}

export async function addProductToQuote(
  data: Omit<QuoteAPI.AddToQuoteRequest, "storeId" | "quoteId">
): Promise<QuoteAPI.AddToQuoteResponse> {
  try {
    const quoteId = (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    const response: QuoteAPI.AddToQuoteResponse = await (
      await client()
    )
      .request("addQuote")
      .body({ ...data, quoteId })
      .execute();

    if (response.quoteId) {
      await setQuoteCookie(response.quoteId);
    }

    return response;
  } catch (error) {
    console.error("Failed to add product to quote:", error);
    throw error;
  }
}

export async function updateQuoteQuantity(
  data: Omit<
    QuoteAPI.QuoteItemUpdateRequest,
    "storeId" | "currencyCode" | "quoteId"
  >
): Promise<QuoteAPI.QuoteItemUpdateResponse> {
  try {
    const quoteId = (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;

    return await (
      await client()
    )
      .request("updateQuote")
      .body({ ...data, quoteId })
      .execute();
  } catch (error) {
    console.error("Failed to update quote quantity:", error);
    throw error;
  }
}

export async function clearQuote(): Promise<QuoteAPI.QuoteClearResponse> {
  try {
    const quoteId = (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    const response = await (await client())
      .request("clearQuote")
      .query({ quoteId })
      .execute();

    if (response.status === "success") {
      (await cookies()).delete(COOKIE_STORAGE_KEY.QUOTE_ID);
    }
    return response;
  } catch (error) {
    console.error("Failed to clear quote:", error);
    throw error;
  }
}

export async function removeQuoteItem(
  data: Omit<
    QuoteAPI.QuoteItemDeleteRequest,
    "storeId" | "currencyCode" | "quoteId"
  >
): Promise<QuoteAPI.QuoteItemDeleteResponse> {
  try {
    const quoteId = (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;

    return await (
      await client()
    )
      .request("deleteQuote")
      .query({ ...data, quoteId })
      .execute();
  } catch (error) {
    console.error("Failed to remove quote item:", error);
    throw error;
  }
}

export async function submitQuote(
  data: Omit<
    QuoteAPI.QuoteItemSubmitRequest,
    "storeId" | "currencyCode" | "quoteId"
  >
): Promise<QuoteAPI.QuoteItemSubmitResponse> {
  try {
    const quoteId = (await cookies()).get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    const response = await (
      await client()
    )
      .request("submitQuote")
      .body({ ...data, quoteId })
      .execute();

    if (response.status === "success") {
      (await cookies()).delete(COOKIE_STORAGE_KEY.QUOTE_ID);
    }

    return response;
  } catch (error) {
    console.error("Failed to submit quote:", error);
    throw error;
  }
}
