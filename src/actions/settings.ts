"use server";

import { CACHE_EXPIRATION_TIME } from "@/constants";
import client from "@/lib/apiClient";
import { getCacheConfig } from "@/utils/cache";
import { blogConfig, tokenExpiryConfig, customerGroupsConfig } from "@/utils/validation";
import { SettingsAPI } from "headless-api-wrapper-types";
import { unstable_cache } from "next/cache";

export async function fetchSettings(): Promise<SettingsAPI.SettingsResponse> {
  try {
    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: "settings",
      tagsTitle: "settings",
    });
    if (storeId) {
      const clientApi = await client();
      const response = await unstable_cache(
        async () => {
          return clientApi.request("getSettings").execute();
        },
        [cacheKey],
        {
          tags: tags,
          revalidate: CACHE_EXPIRATION_TIME,
        }
      )();

      return response;
    }
    return {
      status: "error",
      data: null,
    };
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

export const getCustomerGroups = async (): Promise<SettingsAPI.CustomerGroups[]> => {
  const settings = await fetchSettings();
  if (settings.status === "success") return settings.data?.customerGroups ?? customerGroupsConfig;

  return customerGroupsConfig;
};
