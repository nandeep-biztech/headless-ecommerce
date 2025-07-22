"use server";

import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { validEmail } from "@/utils/validation";
import {
  BlockAPI,
  CmsPageAPI,
  NewsletterAPI,
  WidgetAPI,
} from "headless-api-wrapper-types";
import { NEWSLETTER_SUBSCRIPTION_STATUS } from "@/constants/customer";

export type StaticBlockType =
  | "promotionalBlock"
  | "propositionBlock"
  | "footerBlock";

type EndpointReturnType = {
  promotionalBlock: WidgetAPI.HTMLBlock;
  propositionBlock: WidgetAPI.HTMLBlock;
  footerBlock: WidgetAPI.GetFooterInfoResult;
};

const ENDPOINTS: Record<StaticBlockType, string> = {
  promotionalBlock: "getPromotionalBlocks",
  propositionBlock: "getPropositionStaticBlock",
  footerBlock: "getFooter",
};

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
        additionalParamsList: ["storeId"],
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

export async function getNewsletterSubscriptionStatus(): Promise<NewsletterAPI.GetNewsletterSubscriptionStatusResult> {
  return { subscriberStatus: NEWSLETTER_SUBSCRIPTION_STATUS.UNSUBSCRIBED };
  try {
    const response = await (await client())
      .request("getNewsletterSubscriptionStatus")
      .execute();
    return response;
  } catch (error) {
    console.error("Server-side newsletter subscription status error:", error);
    throw error;
  }
}

export async function setNewsletterSubscription({
  email,
  subscriberStatus,
}: Omit<
  NewsletterAPI.SetNewsletterSubscriptionRequest,
  "storeId"
>): Promise<NewsletterAPI.SetNewsletterSubscriptionResponse> {
  return {
    status: "success",
    data: { subscriberStatus: NEWSLETTER_SUBSCRIPTION_STATUS.SUBSCRIBED },
    message: "Newsletter subscription updated successfully",
  };
  try {
    const response = await (await client())
      .request("setNewsletterSubscription")
      .body({ email, subscriberStatus })
      .execute();
    return response;
  } catch (error) {
    console.error("Server-side newsletter subscription error:", error);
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

export async function getBlock(
  payload: Omit<BlockAPI.GetBlockRequest, "storeId">
): Promise<BlockAPI.GetBlockResponse> {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getBlock").query(payload).execute();
      },
      {
        cacheTitle: `static-blocks-${payload.identifier || "home-layout"}`,
        tagsTitle: "static-blocks",
        additionalParamsList: ["storeId"],
      }
    );

    return response;
  } catch (error) {
    console.error("Server-side contact us error:", error);
    throw error;
  }
}
