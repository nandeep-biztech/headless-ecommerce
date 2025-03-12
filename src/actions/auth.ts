"use server";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import client from "@/lib/apiClient";

import { AccountAPI, AuthAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";
import { getTokenExpirySettings } from "./settings";

export async function registerUser(
  data: Omit<AuthAPI.CustomerRegistrationBody, "storeId">
): Promise<AuthAPI.CustomerRegistrationResponse> {
  try {
    return await (await client())
      .request("customerRegister")
      .body(data)
      .execute();
  } catch (error) {
    console.error("Failed to register User:", error);
    throw error;
  }
}

export async function loginUser(
  data: Omit<AuthAPI.CustomerLoginBody, "storeId">,
  cartId?: string
): Promise<AuthAPI.CustomerLoginResponse & { cartId?: string }> {
  try {
    const response = await (await client())
      .request("customerLogin")
      .body(data)
      .execute();
    let mergedCartId = cartId;
    if (response.status === "success" && response.data?.customerToken) {
      const expiryReesponse = await getTokenExpirySettings();
      const hours = expiryReesponse.customer;
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + hours);

      if (cartId) {
        const mergeCartResponse = await (
          await client()
        )
          .request("mergeCart")
          .headers({ CustomerToken: `Bearer ${response.data.customerToken}` })
          .body({ cartId })
          .execute();
        if (
          mergeCartResponse.status === "success" &&
          mergeCartResponse.data?.cartId
        ) {
          mergedCartId = mergeCartResponse.data.cartId;
        }
      }
      cookies().set({
        name: COOKIE_STORAGE_KEY.AUTH_TOKEN,
        value: response.data.customerToken,
        httpOnly: true,
        secure: process.env.NODE_ENV == "production" ? true : false,
        expires: expiryDate,
      });
      cookies().set({
        name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
        value: response.data.customerGroupId,
        httpOnly: true,
        secure: process.env.NODE_ENV == "production" ? true : false,
        expires: expiryDate,
      });
    }

    return { ...response, cartId: mergedCartId };
  } catch (error) {
    console.error("Failed to login User:", error);
    throw error;
  }
}

export async function socialLoginUser(
  data: Omit<AuthAPI.SocialLoginBody, "storeId">
): Promise<AuthAPI.SocialLoginResponse> {
  try {
    const response = await (await client())
      .request("socialLogin")
      .body(data)
      .execute();

    return response;
  } catch (error) {
    console.error("Failed to login User:", error);
    throw error;
  }
}

export async function forgotPasswordUser(
  data: Omit<AuthAPI.ForgotPasswordBody, "storeId">
): Promise<AuthAPI.ForgotPasswordResponse> {
  try {
    return await (await client())
      .request("forgotPassword")
      .body(data)
      .execute();
  } catch (error) {
    console.error("Failed to send forgot password link:", error);
    throw error;
  }
}

export async function resetPasswordUser(
  data: Omit<AuthAPI.ResetPasswordBody, "storeId">
): Promise<AuthAPI.ResetPasswordResponse> {
  try {
    return await (await client()).request("resetPassword").body(data).execute();
  } catch (error) {
    console.error("Failed to reset password:", error);
    throw error;
  }
}

export async function logoutUser(): Promise<{ status: string }> {
  try {
    cookies().delete(COOKIE_STORAGE_KEY.AUTH_TOKEN);
    cookies().delete(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID);
    return {
      status: "success",
    };
  } catch (error) {
    console.error("Failed to fetch account info:", error);
    throw error;
  }
}

export async function checkCustomer(
  data: Omit<AccountAPI.CheckExistingCustomerRequest, "storeId">
): Promise<AccountAPI.CheckExistingCustomerResponse> {
  try {
    return await (await client())
      .request("existingCustomer")
      .query(data)
      .execute();
  } catch (error) {
    console.error("Failed to check customer:", error);
    throw error;
  }
}
