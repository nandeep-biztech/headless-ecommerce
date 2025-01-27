import { createCustomerCart, getCustomerCart } from "@/actions/cart";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { CartAPI } from "headless-api-wrapper-types";
import { useCallback, useState } from "react";

export const useCart = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [cartDetails, setCartDetails] = useState<CartAPI.CartItemResult>({
    items: [],
  });
  const [itemQuantities, setItemQuantities] =
    useState<CartAPI.UpdateCartRequest>({ cartId: "", cartItem: [] });
  const createCart = useCallback(async () => {
    try {
      const response = await createCustomerCart();
      if (response) {
        localStorage.setItem(LOCAL_STORAGE_KEY.CART_ID, response.cartId);
      }
    } catch (error) {
      console.error("Error creating cart:", error);
    }
  }, []);

  const fetchCartDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (cartId === null) return;
      const response = await getCustomerCart(cartId);
      if (response) setCartDetails({ items: response?.data?.items || [] });
    } catch (error) {
      console.error("Error creating cart:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: CartAPI.Item, qty: number) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    setItemQuantities((prev) => {
      // Check if the item already exists in the cartItem array
      const existingIndex = prev.cartItem.findIndex(
        (prevItem) => prevItem.itemId === item.itemId
      );

      if (existingIndex >= 0) {
        // Update the existing item's quantity
        const updatedCartItems = [...prev.cartItem];
        updatedCartItems[existingIndex].qty = qty;
        return { cartId, cartItem: updatedCartItems };
      }

      // Add a new item if it doesn't exist in the array
      return {
        cartId: cartId,
        cartItem: [
          ...prev.cartItem,
          {
            itemId: item.itemId,
            qty,
            quoteId: item.quoteId,
          },
        ],
      };
    });
  };

  return {
    createCart,
    fetchCartDetails,
    cartDetails,
    isLoading,
    handleQuantityChange,
    itemQuantities
  };
};
