"use server";

import client from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

export type StaticBlockType = "promotionalBlock" | "propositionBlock";

const ENDPOINTS: Record<StaticBlockType, string> = {
  promotionalBlock: "getPromotionalBlocks",
  propositionBlock: "getPropositionStaticBlock",
};

export async function fetchStaticBlock(
  blockType: StaticBlockType
): Promise<WidgetAPI.HTMLBlock> {
  try {
    const response = await (await client())
      .request(ENDPOINTS[blockType])
      .body({ storeId: 1 })
      .execute();
    return response.data;
  } catch (error) {
    console.error("Failed to fetch block:", error);
    return { htmlData: "" } as WidgetAPI.HTMLBlock;
  }
}
