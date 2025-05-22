"use server";

import { createCustomerClientInstance } from "@/lib/apiClient";
import { QuoteAPI } from "headless-api-wrapper-types";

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
        .params(payload)
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch order details:", error);
    return {} as QuoteAPI.QuoteItemsAccountResponse;
  }
}