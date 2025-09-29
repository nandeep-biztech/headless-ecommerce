import { getRecentlyOrderedItems } from "@/actions/order";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useCart } from "@/hooks/useCart";
import { CartAPI, OrderAPI } from "headless-api-wrapper-types";
import { useCallback, useState, useEffect } from "react";

export const useRecentlyOrderedItems = () => {
  const [recentlyOrderedItems, setRecentlyOrderedItems] = useState<
    OrderAPI.RecentlyOrderedItem[]
  >([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAddToCartExecuting, setIsAddToCartExecuting] =
    useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const { addToCart, alert, clearAlert } = useCart();
  const { customerInfo } = useCustomerInfo();

  // Fetch recently ordered items
  useEffect(() => {
    const fetchRecentlyOrderedItems = async () => {
      try {
        setIsLoading(true);
        const response = await getRecentlyOrderedItems();
        setRecentlyOrderedItems(response.data?.items || []);
      } catch (err) {
        console.error("Error fetching recently ordered items:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (customerInfo?.id) {
      fetchRecentlyOrderedItems();
    }
  }, [customerInfo?.id]);

  // Handle item selection
  const handleItemSelection = useCallback((index: number, checked: boolean) => {
    setSelectedItems((prev) => {
      const newSelected = new Set(prev);
      if (checked) {
        newSelected.add(index.toString());
      } else {
        newSelected.delete(index.toString());
      }
      return newSelected;
    });
  }, []);

  // Handle adding selected items to cart
  const handleAddSelectedToCart = useCallback(async () => {
    if (selectedItems.size === 0) {
      return;
    }

    setIsAddToCartExecuting(true);
    try {
      // Get only the selected items using index
      const selectedItemsData =
        recentlyOrderedItems?.filter((_, index: number) => {
          return selectedItems.has(index.toString());
        }) || [];

      const payload: Omit<CartAPI.AddToCartRequest, "cartId" | "storeId"> = {
        flag: "recently-order",
        items: selectedItemsData.map((item) => ({
          qty: item.qty,
          attributes: item.attributes,
          options: item.options,
          sku: item.sku,
          productId: item.productId,
        })),
      };

      await addToCart(payload, () => {});

      setSelectedItems(new Set());
    } catch (error) {
      console.error("Error adding items to cart:", error);
    } finally {
      setIsAddToCartExecuting(false);
    }
  }, [selectedItems, recentlyOrderedItems, addToCart]);

  // Clear selection
  const clearSelection = useCallback(() => {
    setSelectedItems(new Set());
  }, []);

  return {
    // Data
    recentlyOrderedItems,

    // Loading states
    isLoading,
    isAddToCartExecuting,

    // Selection state
    selectedItems,

    // Actions
    handleItemSelection,
    handleAddSelectedToCart,
    clearSelection,

    alert,
    clearAlert,
  };
};
