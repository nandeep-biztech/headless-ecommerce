import { WishlistAPI } from "headless-api-wrapper-types";
import { NextRequest } from "next/server";
import client from '@/lib/apiClient';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const payload: Omit<WishlistAPI.ShareWishlistPageRequest, "storeId"> = {
      code: request.nextUrl.searchParams.get("code") ?? "",
    };
    
    const apiClient = await client();
    if (apiClient) {
      const response: WishlistAPI.ShareWishlistPageResponse = await apiClient
        .request("shareWishlistPage")
        .body(payload)
        .execute();
      
      return Response.json(response);
    }
  } catch (error) {
    console.error("Failed to fetch shared wishlist items:", error);
  }
}
