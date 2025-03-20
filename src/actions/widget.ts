"use server";

import client from "@/lib/apiClient";
import { fetchWithCache } from "@/utils/cache";
import { validEmail } from "@/utils/validation";
import {
  CmsPageAPI,
  NewsletterAPI,
  WidgetAPI,
} from "headless-api-wrapper-types";

export type StaticBlockType =
  | "promotionalBlock"
  | "propositionBlock"
  | "footerBlock"
  | "bannerSlider";

type EndpointReturnType = {
  promotionalBlock: WidgetAPI.HTMLBlock;
  propositionBlock: WidgetAPI.HTMLBlock;
  footerBlock: WidgetAPI.GetFooterInfoResult;
  bannerSlider: WidgetAPI.GetBannerInfoResult;
};

const ENDPOINTS: Record<StaticBlockType, string> = {
  promotionalBlock: "getPromotionalBlocks",
  propositionBlock: "getPropositionStaticBlock",
  footerBlock: "getFooter",
  bannerSlider: "getBannerInfo",
};

// export async function fetchBlock<T>(endpoint: string): Promise<T | null> {
//   try {
//     const response = await (await client()).request(endpoint).execute();

//     return response.data;
//   } catch (error) {
//     console.error("Failed to fetch block: " + endpoint, error);
//     return null;
//   }
// }

export async function fetchBlock<T>(endpoint: string): Promise<T | null> {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request(endpoint).execute();
      },
      {
        cacheTitle: `static-blocks-${endpoint}`,
        tagsTitle: "static-blocks",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Failed to fetch block: " + endpoint, error);
    return null;
  }
}

export async function fetchStaticBlock<T extends StaticBlockType>(
  blockType: T
): Promise<EndpointReturnType[T] | null> {
  return fetchBlock<EndpointReturnType[T]>(ENDPOINTS[blockType]);
}

export async function subscribeToNewsletter(
  email: string
): Promise<NewsletterAPI.FooterNewsletterSubscriptionResponse> {
  try {
    if (validEmail(email)) {
      const response = await (await client())
        .request("subscribeNewsletter")
        .body({ email })
        .execute();
      return response;
    }

    throw new Error("Invalid email address provided.");
  } catch (error) {
    console.error("Server-side subscription error:", error);
    throw error;
  }
}

export async function saveContactUsForm(
  formData: Omit<CmsPageAPI.ContactUsFormRequest, "storeId">
): Promise<CmsPageAPI.ContactUsFormResponse | null> {
  try {
    const response = await (await client())
      .request("submitContactUsForm")
      .body(formData)
      .execute();

    return response;
  } catch (error) {
    console.error("Server-side contact us error:", error);
    throw error;
  }
}
