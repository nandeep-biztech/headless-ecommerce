import { createCustomerCart, getCustomerCart } from "@/actions/cart";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { CartAPI } from "headless-api-wrapper-types";
import { useState } from "react";

export const useCart = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [cartDetails, setCartDetails] = useState<CartAPI.CartItemResult>({
    items: [],
  });
  const createCart = async () => {
    try {
      const response = await createCustomerCart();
      if (response) {
        localStorage.setItem(LOCAL_STORAGE_KEY.CART_ID, response.cartId);
      }
    } catch (error) {
      console.error("Error creating cart:", error);
    }
  };

  const fetchCartDetails = async () => {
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
  };

  return { createCart, fetchCartDetails, cartDetails, isLoading };
};
