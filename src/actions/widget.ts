"use server";

import client from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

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

export async function fetchBlock<T>(endpoint: string) {
  try {
    const response = await (await client())
      .request(endpoint)
      .body({ storeId: 1 })
      .execute();
    return response.data;
  } catch (error) {
    console.error("Failed to fetch block:", error);
    return {} as T;
  }
}

export async function fetchStaticBlock<T extends StaticBlockType>(
  blockType: T
): Promise<EndpointReturnType[T]> {
  return fetchBlock<EndpointReturnType[T]>(ENDPOINTS[blockType]);
}
