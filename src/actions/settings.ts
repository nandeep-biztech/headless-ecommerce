"use server";

import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import {
  blogConfig,
  tokenExpiryConfig,
  customerGroupsConfig,
  currencyConfig,
} from "@/utils/validation";
import { SettingsAPI, WidgetAPI } from "headless-api-wrapper-types";

export async function fetchWebSiteSettings(): Promise<SettingsAPI.VerifyActivationKeyResult> {
  try {
    const clientApi = await client();
    // const response = clientApi.request("verifyActivationKey").execute();
    const response = {
      "status": "failure",
      "data": null,
      "message": "Flare Theme is not enabled. Please enable it from Theme Flare > Global Settings > Theme Options > Theme Activation"
    };

    // return response;
    return response;
  } catch (error) {
    console.error("Error fetching webSite settings:", error);
    return {
      status: "error",
      message: "Something want wrong!!",
      data: null,
    };
  }
}

export async function fetchSettings(): Promise<SettingsAPI.SettingsResponse> {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getSettings").execute();
      },
      {
        cacheTitle: "settings",
        tagsTitle: "settings",
        additionalParamsList: ["storeId"],
      }
    );

    return response;
  } catch (error) {
    console.error("Error fetching settings:", error);
    return {
      status: "error",
      data: null,
    };
  }
}

export const getTokenExpirySettings =
  async (): Promise<SettingsAPI.TokenExpirySettings> => {
    const settings = await fetchSettings();
    if (settings.status === "success")
      return settings.data?.tokenExpiryHrs ?? tokenExpiryConfig;

    return tokenExpiryConfig;
  };

export const getBlogSettings = async (): Promise<SettingsAPI.BlogSettings> => {
  const settings = await fetchSettings();
  if (settings.status === "success") return settings.data?.blog ?? blogConfig;

  return blogConfig;
};

export const getCustomerGroups = async (): Promise<
  SettingsAPI.CustomerGroups[]
> => {
  const settings = await fetchSettings();
  if (settings.status === "success")
    return settings.data?.customerGroups ?? customerGroupsConfig;

  return customerGroupsConfig;
};

export const getAvailableCurrency = async (): Promise<WidgetAPI.Currency> => {
  const settings = await fetchSettings();
  if (settings.status === "success")
    return settings.data?.currency ?? currencyConfig;

  return currencyConfig;
};

export async function fetchWebSiteSettings(): Promise<SettingsAPI.VerifyActivationKeyResult> {
  try {
    const clientApi = await client();
    const response = clientApi.request("verifyActivationKey").execute();

    return response;
  } catch (error) {
    console.error("Error fetching webSite settings:", error);
    return {
      status: "error",
      message: "Something want wrong!!",
      data: null,
    };
  }
}