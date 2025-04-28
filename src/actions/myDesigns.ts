"use server";

import { createCustomerClientInstance } from "@/lib/apiClient";
import { AccountAPI } from "headless-api-wrapper-types";

export async function getMyDesigns(payload: Omit<
  AccountAPI.GetMyDesignsRequest,
  "storeId" | "currencyCode"
>): Promise<AccountAPI.GetMyDesignsResponse> {
  try{
    const client = await createCustomerClientInstance();
    let response: AccountAPI.GetMyDesignsResponse =
      {} as AccountAPI.GetMyDesignsResponse;

    if (client) {
      response = await client
        .request("getMyDesigns")
        .query({payload})
        .execute();
    }

    return response;
  } catch (error) {
    console.error("Failed to fetch my design:", error);
    return {} as AccountAPI.GetMyDesignsResponse;
  }
}

export async function deleteMyDesign(
  designId: AccountAPI.DeleteMyDesignRequest
): Promise<AccountAPI.DeleteMyDesignResponse> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("deleteMyDesign")
        .params(designId)
        .execute();

      return response;
    }

    return {} as AccountAPI.DeleteMyDesignResponse;
  } catch (error) {
    console.error("Failed to delete my design:", error);
    return {} as AccountAPI.DeleteMyDesignResponse;
  }
}