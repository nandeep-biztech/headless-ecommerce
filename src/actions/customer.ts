"use server";
import { createCustomerClientInstance } from "@/lib/apiClient";
import { AccountAPI } from "headless-api-wrapper-types";
import { AddProfileFormData } from "headless-ui-components/Account";

export async function getAccountInfo(): Promise<AccountAPI.CustomerInfoResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      return await client.request("getCustomerInfo").execute();
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}

export async function updateAccountInformation(
  data: AccountAPI.CustomerInfoBody
): Promise<AccountAPI.CustomerInfoUpdateResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("updateCustomerInfo").body(data).execute();
      return response;
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}

export async function updateProfilePic(
  data: AddProfileFormData
): Promise<AccountAPI.CustomerProfileResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client.request("customerProfileImage").body(data).execute();
      return response;
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}
