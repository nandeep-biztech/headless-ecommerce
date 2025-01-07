"use server";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import client, { createCustomerClientInstance } from "@/lib/apiClient";

import { AuthAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";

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

export async function loginUser(
  data: Omit<AuthAPI.CustomerLoginBody, "storeId">
): Promise<AuthAPI.CustomerLoginResponse> {
  try {
    const response = await (await client())
      .request("customerLogin")
      .body(data)
      .execute();

    if (response.status === "success" && response.data?.customerToken) {
      cookies().set(COOKIE_STORAGE_KEY.AUTH_TOKEN, response.data.customerToken);
      return response;
    }

    return {
      status: "error",
      data: {
        customerToken: "",
      },
    };
  } catch (error) {
    console.error("Failed to login User:", error);
    throw error;
  }
}

export async function forgotPasswordUser(
  data: Omit<AuthAPI.ForgotPasswordBody, "storeId">
): Promise<AuthAPI.ForgotPasswordResponse> {
  try {
    const response = await (await client())
      .request("forgotPassword")
      .body(data)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to send forgot password link:", error);
    throw error;
  }
}

export async function logoutUser(): Promise<{ status: string }> {
  try {
    cookies().delete(COOKIE_STORAGE_KEY.AUTH_TOKEN);
    return {
      status: "success",
    };
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}

export async function getAccountInfo() {
  try {
    const response = await (await createCustomerClientInstance())
      .request("getCustomerInfo")
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}
