import { createCustomerClientInstance } from "@/lib/apiClient";
import { WishlistAPI } from "headless-api-wrapper-types";
import { fetchCurrentCurrencyFromCookies } from "@/utils/cookies";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const payload = {
      currencyCode: fetchCurrentCurrencyFromCookies(),
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response: WishlistAPI.GetWishlistResponse = await client
        .request("getWishlist")
        .query(payload)
        .execute();

      return Response.json(response);
    }
  } catch (error) {
    console.error("Failed to fetch wishlist:", error);
  }
}
