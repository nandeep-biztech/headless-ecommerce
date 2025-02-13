import { createCustomerClientInstance } from "@/lib/apiClient";
import { WishlistAPI } from "headless-api-wrapper-types";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const client = await createCustomerClientInstance();
    
    if (!client) {
      return Response.json({ error: "Client instance could not be created" }, { status: 500 });
    }

    const response: WishlistAPI.WishlistCountResponse = await client
      .request("wishlistCount")
      .execute();

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch wishlist count:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
