import { createCustomerClientInstance } from "@/lib/apiClient";
import { WishlistAPI } from "headless-api-wrapper-types";

export async function GET() {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response: WishlistAPI.GetWishlistResponse = await client
        .request("getWishlist")
        .execute();

      return Response.json(response);
    }
  } catch (error) {
    console.error("Failed to fetch wishlist:", error);
  }
}
