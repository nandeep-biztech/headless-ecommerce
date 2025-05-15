"use server";

import { COOKIE_STORAGE_KEY } from "@/constants/customer";
// import client from "@/lib/apiClient";
import { QuoteAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";

export async function setQuoteCookie(id: string) {
  const hours = 8;
  const expiryDate = new Date();
  expiryDate.setHours(expiryDate.getHours() + hours);
  cookies().set({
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
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    const payload = { ...data, quoteId };
    console.log("addProductToQuote------------------", payload);
    await setQuoteCookie("11");
    return {
      status: "success",
      message: "Product added to quote",
      data: null,
      quoteId: "11",
    };

    // return await (await client()).request("addToCart").body(payload).execute();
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
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    if (!quoteId) {
      return { status: "failure", message: "Unable to proceed", data: null };
    }
    const payload = { ...data, quoteId };
    //   return await (await client()).request("updateCart").body(data).execute();
    console.log("updateQuoteQuantity------------------", payload);
    return { status: "success", message: "Update Success", data: null };
  } catch (error) {
    console.error("Failed to update cart:", error);
    throw error;
  }
}

//   export async function clearQuote(
//     data: Omit<QuoteAPI.ClearCartRequest, "storeId">
//   ): Promise<QuoteAPI.ClearCartResponse> {
//     try {
//       const response = await (await client())
//         .request("clearCart")
//         .query(data)
//         .execute();
//       return response;
//     } catch (error) {
//       console.error("Failed to clear cart:", error);
//       throw error;
//     }
//   }

export async function removeQuoteItem(
  data: Omit<
    QuoteAPI.QuoteItemDeleteRequest,
    "storeId" | "currencyCode" | "quoteId"
  >
): Promise<QuoteAPI.QuoteItemDeleteResponse> {
  try {
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    return { status: "failure", message: "Unable to proceed", data: null };
    if (!quoteId) {
      return { status: "failure", message: "Unable to proceed", data: null };
    }
    const payload = { ...data, quoteId };
    // return await (await client())
    //   .request("removeCartItem")
    //   .query(data)
    //   .execute();
    console.log("removeQuoteItem------------------", payload);
    return { status: "success", message: "Remove Success", data: null };
  } catch (error) {
    console.error("Failed to remove cart item:", error);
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
    const quoteId = cookies().get(COOKIE_STORAGE_KEY.QUOTE_ID)?.value;
    if (!quoteId) {
      return { status: "failure", message: "Unable to proceed", data: null };
    }
    const payload = { ...data, quoteId };
    // return await (await client())
    //   .request("submitQuote")
    //   .body(data)
    //   .execute();
    console.log("submitQuote------------------", payload);
    cookies().delete(COOKIE_STORAGE_KEY.QUOTE_ID);
    return { status: "success", message: "Submit Success", data: null };
  } catch (error) {
    console.error("Failed to submit quote:", error);
    throw error;
  }
}
