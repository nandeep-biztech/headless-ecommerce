"use server";

import client from "@/lib/apiClient";
import { AccountAPI } from "headless-api-wrapper-types";

export async function getCountires(): Promise<AccountAPI.CountryListResponse> {
  try {
    return await (await client()).request("getCountryList").execute();
  } catch (error) {
    console.error("Failed to get countries:", error);
    throw error;
  }
}

export async function getStates(
  countryId: string
): Promise<AccountAPI.StateBasedOnCountryResponse> {
  try {
    return await (await client())
      .request("stateBasedOnCountry")
      .query({ countryCode: countryId })
      .execute();
  } catch (error) {
    console.error("Failed to get states:", error);
    throw error;
  }
}
