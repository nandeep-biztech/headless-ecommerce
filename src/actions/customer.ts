"use server";
import client from "@/lib/apiClient";

import { AuthAPI } from "headless-api-wrapper-types";

export async function registerUser(
  data: Omit<AuthAPI.CustomerRegistrationBody, "storeId">
): Promise<AuthAPI.CustomerRegistrationResponse> {
  try {
    const response = await (await client())
      .request("customerRegister")
      .body(data)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to register User:", error);
    throw error;
  }
}
