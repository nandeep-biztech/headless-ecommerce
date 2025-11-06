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

    // Ensure artist_marketplace is attached to the response
    if (response.status === "success" && response.data) {
      if (!response.data.artistMarketplace) {
        response.data.artistMarketplace = {
          isArtistMarketplaceEnable: true,
          registrationUrl: "",
        };
      }
      // Also ensure artist_marketplace (snake_case) is available
      if (!response.data.artist_marketplace) {
        response.data.artist_marketplace = {
          is_artist_marketplace_enable: true,
          registration_url: "",
        };
      }
    }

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
