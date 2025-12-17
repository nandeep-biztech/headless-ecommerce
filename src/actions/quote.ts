"use server";

import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import client, { createCustomerClientInstance } from "@/lib/apiClient";
import { QuoteAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";
import { getQuoteIdFromCookie } from "./helper";
import { isProduction } from "@/utils/helpers";

export async function setQuoteCookie(id: string) {
  const hours = 8;
  const expiryDate = new Date();
  expiryDate.setHours(expiryDate.getHours() + hours);
  (await cookies()).set({
    name: COOKIE_STORAGE_KEY.QUOTE_ID,
    value: id,
    httpOnly: true,
    secure: isProduction(),
    expires: expiryDate,
  });
}

export async function addProductToQuote(
  data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">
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
    let response: QuoteAPI.QuoteItemSubmitResponse =
      {} as QuoteAPI.QuoteItemSubmitResponse;
    response = await (
      await client()
    )
      .request("submitQuote")
      .body({ ...data, quoteId })
      .execute();

    // If we have a quoteId on response.data, encode it to base64
    if (response && response.quoteId) {
      try {
        response.quoteId = Buffer.from(response.quoteId).toString("base64");
      } catch (e) {
        console.error("Failed to encode quoteId to base64:", e);
      }
    }

    if (response.status === "success") {
      (await cookies()).delete(COOKIE_STORAGE_KEY.QUOTE_ID);
    }

    return response;
  } catch (error) {
    console.error("Failed to submit quote:", error);
    throw error;
  }
}

export async function getQuoteDetails({
  quoteId,
}: {
  quoteId: number;
}): Promise<QuoteAPI.QuoteDetailResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: QuoteAPI.QuoteDetailResponse =
      {} as QuoteAPI.QuoteDetailResponse;
    if (client) {
      response = await client
        .request("getQuoteDetail")
        .query({ quoteId })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch quote details:", error);
    return {} as QuoteAPI.QuoteDetailResponse;
  }
}

export async function getMyAccountQuotes(
  payload: Omit<QuoteAPI.QuoteItemsAccountRequest, "storeId" | "currencyCode">
): Promise<QuoteAPI.QuoteItemsAccountResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: QuoteAPI.QuoteItemsAccountResponse =
      {} as QuoteAPI.QuoteItemsAccountResponse;

    if (client) {
      response = await client
        .request("getQuoteItemsAccount")
        .query(payload)
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order details:", error);
    return {} as QuoteAPI.QuoteItemsAccountResponse;
  }
}

export async function addCommentToQuote(
  data: Omit<QuoteAPI.QuoteCommentSubmitRequest, "storeId" | "currencyCode">
): Promise<QuoteAPI.AddToQuoteResponse> {
  try {
    const response: QuoteAPI.AddToQuoteResponse = await (await client())
      .request("submitQuoteComment")
      .body(data)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to add product to quote:", error);
    throw error;
  }
}

export async function fetchCommentOfQuote(
  quoteId: number
): Promise<QuoteAPI.QuoteCommentListResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: QuoteAPI.QuoteCommentListResponse =
      {} as QuoteAPI.QuoteCommentListResponse;

    if (client) {
      response = await client
        .request("getQuoteComments")
        .query({ quoteId: Number(quoteId) })
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order details:", error);
    return {} as QuoteAPI.QuoteCommentListResponse;
  }
}

export async function handleQuoteApproveReject(
  payload: Omit<QuoteAPI.QuoteApproveRequest, "storeId">
): Promise<QuoteAPI.QuoteApproveResponse> {
  try {
    const client = await createCustomerClientInstance();
    let response: QuoteAPI.QuoteApproveResponse =
      {} as QuoteAPI.QuoteApproveResponse;

    if (client) {
      response = await client.request("quoteApprove").body(payload).execute();
    }

    console.log("response", response);

    return response;
  } catch (error) {
    console.error("Failed to fetch order details:", error);
    return {} as QuoteAPI.QuoteApproveResponse;
  }
}

export async function getQuoteItem(
  data: Omit<QuoteAPI.QuoteItemEditRequest, "storeId" | "quoteId">
): Promise<QuoteAPI.QuoteItemEditResponse> {
  try {
    const quoteId = await getQuoteIdFromCookie();
    const response = await (
      await client()
    )
      .request("quoteItemEdit")
      .query({ ...data, quoteId: quoteId })
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to get quote item:", error);
    throw error;
  }
}
