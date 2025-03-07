"use server";
import client from "@/lib/apiClient";
import {
  cartTaxConfig,
  passwordConfig,
  socialConfig,
  tokeyExpiryConfig,
  shareWishlistConfig,
  shippingOrigin,
  orderTaxConfig,
  blogConfig,
} from "@/utils/validation";
import { SettingsAPI } from "headless-api-wrapper-types";

export async function fetchSettings(): Promise<SettingsAPI.SettingsResponse> {
  try {
    return await (await client()).request("getSettings").execute();
  } catch (error) {
    console.error("Error fetching settings:", error);
    return {
      status: "error",
      data: null,
    };
  }
}

export const getPasswordSettings =
  async (): Promise<SettingsAPI.PasswordSettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.password ?? passwordConfig;

    return passwordConfig;
  };

export const getSocialSettings = async (): Promise<SettingsAPI.SocialLogin> => {
  const settings = await fetchSettings();
  if (settings.status === "success")
    return settings.data?.socialLogin ?? socialConfig;

  return socialConfig;
};

export const getTokenExpirySettings =
  async (): Promise<SettingsAPI.TokenExpirySettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.tokenExpiryHrs ?? tokeyExpiryConfig;

    return tokeyExpiryConfig;
  };

export const getShareWishlistSettings =
  async (): Promise<SettingsAPI.ShareWishlistSettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.shareWishlist ?? shareWishlistConfig;

    return shareWishlistConfig;
  };

export const getCartTaxSettings =
  async (): Promise<SettingsAPI.CartTaxSettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.taxShippingCartDisplay ?? cartTaxConfig;

    return cartTaxConfig;
  };

export const getShippingOrigin =
  async (): Promise<SettingsAPI.ShippingOrigin> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.shippingOrigin ?? shippingOrigin;

    return shippingOrigin;
  };

export const getOrderDetailTaxSettings =
  async (): Promise<SettingsAPI.OrderTaxDisplaySettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.orderDisplay ?? orderTaxConfig;

    return orderTaxConfig;
  };

export const getBlogSettings = async (): Promise<SettingsAPI.BlogSettings> => {
  const settings = await fetchSettings();
  if (settings.status === "success")
    return settings.data?.blogSettings ?? blogConfig;

  return blogConfig;
};
