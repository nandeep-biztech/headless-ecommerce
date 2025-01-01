"use server";
import client from "@/lib/apiClient";
import { passwordConfig } from "@/utils/validation";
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
