"use server";

import client, { createCustomerClientInstance } from "@/lib/apiClient";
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

export async function saveAddress(
  formData: AccountAPI.AddCustomerAddressRequest
): Promise<AccountAPI.AddCustomerAddressResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("addCustomerAddress").body(formData).execute();
      return response;
    }

    return null;
  } catch (error) {
    console.error("Failed to save address: ", error);
    throw error;
  }
}

export async function deleteAddress(
  {addressId}: AccountAPI.DeleteCustomerAddressRequest
): Promise<AccountAPI.DeleteCustomerAddressResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("deleteCustomerAddress")
        .params({addressId})
        .execute();
        console.log(response, "response GD Test")
      return response;
    }
    console.log('object')

    return null;
  } catch (error) {
    console.error("Failed to delete address: ", error);
    throw error;
  }
}

export async function getAllCustomerAddress(): Promise<AccountAPI.GetAllAddressResponse | []> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("getAllAddress").execute();
      return response;
    }

    return [];
  } catch (error) {
    console.error("Failed to get all customer address:", error);
    throw error;
  }
}