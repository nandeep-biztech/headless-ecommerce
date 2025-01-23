import { ApiResponse, ProductAPI } from "headless-api-wrapper-types";

type WishlistResult = ApiResponse<{
  wishlistId: number;
  items: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
}>;

export async function getWishlist(): Promise<WishlistResult> {
  try {
    const response = await fetch(`/api/wishlist`);
    const data: WishlistResult = await response.json();

    return data;
  } catch (error) {
    console.error("Failed to fetch wishlist:", error);
    return {
      data: {
        wishlistId: 0,
        items: [],
        pagination: {} as ProductAPI.Pagination,
      },
      status: "error",
    } as WishlistResult;
  }
}
