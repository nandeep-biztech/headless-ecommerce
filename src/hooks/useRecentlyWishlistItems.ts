import { getWishlist } from "@/actions/wishlist";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useCart } from "@/hooks/useCart";
import { WishlistAPI } from "headless-api-wrapper-types";
import { useCallback, useState, useEffect } from "react";
import { useWishlist } from "./useWishlist";

export const useRecentlyWishlistItems = () => {
  const [wishlistItems, setWishlistItems] = useState<
    WishlistAPI.WishlistItem[]
  >([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [removingWishlistItems, setRemovingWishlistItems] = useState<
    Set<number>
  >(new Set());
  const [addingCartItems, setAddingCartItems] = useState<Set<number>>(
    new Set()
  );
  const { addToCart, alert: cartAlert, clearAlert: clearCartAlert } = useCart();
  const { removeItemFromWishlist } = useWishlist();
  const { customerInfo } = useCustomerInfo();

  // Fetch wishlist items
  useEffect(() => {
    const fetchWishlistItems = async () => {
      try {
        setIsLoading(true);
        const response = await getWishlist({ limit: 3 });
        setWishlistItems(response.data?.items || []);
      } catch (err) {
        console.error("Error fetching wishlist items:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (customerInfo?.id) {
      fetchWishlistItems();
    }
  }, [customerInfo?.id]);

  // Handle adding individual wishlist item to cart
  const handleAddWishlistItemToCart = useCallback(
    async (item: WishlistAPI.WishlistItem) => {
      setAddingCartItems((prev) => new Set(prev).add(item.wishlistItemId));
      try {
        const cartResult = await addToCart(
          {
            items: [
              {
                sku: item.sku,
                qty: item.qty ?? 1,
                productId: item.productId?.toString() ?? "",
                attributes:
                  "configurableOptions" in item
                    ? (
                        item.configurableOptions as WishlistAPI.WishlistItem["configurableOptions"]
                      )?.map((item) => ({
                        optionId: item.optionId,
                        optionValue: item.optionValue,
                      }))
                    : [],
              },
            ],
            options:
              item.customOptions?.map((option) => ({
                optionId: option.optionId,
                optionValue: option.optionValue,
                ...(option.fileContent
                  ? { fileContent: option.fileContent }
                  : {}),
                ...(option.type ? { type: option.type } : {}),
              })) ?? [],
          },
          () => {}
        );
        if (cartResult) {
          await handleRemoveWishlistItem(item);
        }
      } catch (error) {
        console.error("Error adding wishlist item to cart:", error);
      } finally {
        setAddingCartItems((prev) => {
          const newSet = new Set(prev);
          newSet.delete(item.wishlistItemId);
          return newSet;
        });
      }
    },
    [addToCart]
  );

  // Handle removing wishlist item
  const handleRemoveWishlistItem = useCallback(
    async (wishlistItem: WishlistAPI.WishlistItem) => {
      setRemovingWishlistItems((prev) =>
        new Set(prev).add(wishlistItem.wishlistItemId)
      );
      try {
        const action = removeItemFromWishlist({
          sku: wishlistItem.sku,
          wishlistItemId: wishlistItem.wishlistItemId,
        });

        return await action.then((response) => {
          if (response) {
            setWishlistItems((prev) =>
              prev.filter(
                (item) => item.wishlistItemId !== wishlistItem.wishlistItemId
              )
            );
          }
          return response;
        });
      } catch (error) {
        console.error("Error removing wishlist item:", error);
      } finally {
        setRemovingWishlistItems((prev) => {
          const newSet = new Set(prev);
          newSet.delete(wishlistItem.wishlistItemId);
          return newSet;
        });
      }
    },
    [removeItemFromWishlist, setWishlistItems]
  );

  // Helper function to check if a specific item is being removed
  const isRemovingWishlistItem = useCallback(
    (wishlistItemId: number): boolean => {
      return removingWishlistItems.has(wishlistItemId);
    },
    [removingWishlistItems]
  );

  // Helper function to check if a specific item is being added to cart
  const isAddingCartItem = useCallback(
    (wishlistItemId: number): boolean => {
      return addingCartItems.has(wishlistItemId);
    },
    [addingCartItems]
  );

  return {
    wishlistItems,
    isLoading,
    isAddingCartItem,
    isRemovingWishlistItem,
    handleAddWishlistItemToCart,
    handleRemoveWishlistItem,
    cartAlert,
    clearCartAlert,
  };
};
