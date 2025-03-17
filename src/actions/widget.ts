"use server";

import { CACHE_EXPIRATION_TIME } from "@/constants";
import client from "@/lib/apiClient";
import { getCacheConfig } from "@/utils/cache";
import { validEmail } from "@/utils/validation";
import {
  CmsPageAPI,
  NewsletterAPI,
  WidgetAPI,
} from "headless-api-wrapper-types";
import { unstable_cache } from "next/cache";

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
    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: `static-blocks-${endpoint}`,
      tagsTitle: "static-blocks",
    });
    if (storeId) {
      const clientApi = await client();
      const response = await unstable_cache(
        async () => {
          return clientApi.request(endpoint).execute();
        },
        [cacheKey],
        {
          tags: tags,
          revalidate: CACHE_EXPIRATION_TIME,
        }
      )();

      return response.data;
    }

    return null;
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
