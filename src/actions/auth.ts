"use server";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
import client from "@/lib/apiClient";

import { AccountAPI, AuthAPI, SettingsAPI } from "headless-api-wrapper-types";
import { cookies } from "next/headers";
import {
  createAuthTokenCookie,
  createCartCookie,
  deleteAuthTokenCookie,
  deleteCartCookie,
  getCartIdFromCookie,
} from "./helper";
import { isProduction } from "@/utils/helpers";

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
  tokenExpirySettings: SettingsAPI.TokenExpirySettings
): Promise<AuthAPI.CustomerLoginResponse & { cartId?: string }> {
  try {
    const cartId = await getCartIdFromCookie();
    const response = await (await client())
      .request("customerLogin")
      .body(data)
      .execute();
    let mergedCartId = cartId;
    if (response.status === "success" && response.data?.customerToken) {
      const hours = tokenExpirySettings.customer;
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
          mergeCartResponse.cartId
        ) {
          mergedCartId = mergeCartResponse.cartId;
        }
      }
      await createAuthTokenCookie(response.data.customerToken, expiryDate);
      (await cookies()).set({
        name: COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID,
        value: response.data.customerGroupId,
        httpOnly: true,
        secure: isProduction(),
        expires: expiryDate,
      });
      if (mergedCartId) {
        await createCartCookie(mergedCartId);
      }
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
    console.log("socialLoginUser data", data);
    const response = await(await client())
      .request("socialLogin")
      .body(data)
      .execute();
    console.log("socialLoginUser response", response);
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
    await (await client()).request("customerLogout").execute();
    await deleteAuthTokenCookie();
    (await cookies()).delete(COOKIE_STORAGE_KEY.CUSTOMER_GROUP_ID);
    (await cookies()).delete(COOKIE_STORAGE_KEY.QUOTE_ID);
    await deleteCartCookie();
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
