import {
  clearCart,
  createCustomerCart,
  getCustomerCart,
  removeCartItem,
  updateCartQuantity,
} from "@/actions/cart";
import { moveCartToWishlist } from "@/actions/wishlist";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { CartAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components";
import { useCallback, useState } from "react";

export const useCart = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isClearCartLoading, setIsClearCartLoading] = useState(false);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { refetchCartDetails } = useCartDetails();
  const [cartDetails, setCartDetails] = useState<CartAPI.CartItemResult>({
    items: [],
  });
  const [itemQuantities, setItemQuantities] = useState<Omit<
    CartAPI.UpdateCartRequest,
    "storeId"
  > | null>(null);
  const { updateItems } = useWishlistContext();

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
      const newItem = {
        itemId: item.itemId,
        qty,
        quoteId: item.quoteId,
      };
      if (prev === null) {
        return {
          cartId: cartId,
          cartItem: [newItem],
        };
      }

      const existingIndex = prev.cartItem.findIndex(
        (prevItem) => prevItem.itemId === item.itemId
      );

      if (existingIndex !== -1) {
        const updatedCartItems = [...prev.cartItem];
        updatedCartItems[existingIndex].qty = qty;
        return { cartId, cartItem: updatedCartItems };
      }

      return {
        cartId: cartId,
        cartItem: [...prev.cartItem, newItem],
      };
    });
  };

  const updateQuantity = async () => {
    clearAlert();
    setIsQuantityUpdating(true);
    try {
      if (itemQuantities === null) return;
      const response = await updateCartQuantity(itemQuantities);
      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.cart.updateQuantitySuccess,
          "success"
        );
        setItemQuantities(null);
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.updateQuantityError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error updating cart:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  const clearCustomerCart = async () => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    setIsClearCartLoading(true);
    try {
      const response = await clearCart({
        cartId: cartId,
      });
      if (response?.status === "success") {
        showAlert(
          response.message ||
            localization.messages.cart.clearCustomerCartSuccess,
          "success"
        );
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.clearCustomerCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setIsClearCartLoading(false);
    }
  };

  const removeItemFromCart = async (itemId: number) => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    try {
      const response = await removeCartItem({
        cartId: cartId,
        itemId: itemId,
      });
      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.cart.removeItemSuccess,
          "success"
        );
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.removeItemError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error removing item from cart:", error);
    }
  };

  const moveItemToWishlist = async (item: CartAPI.Item) => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;

    try {
      const response = await moveCartToWishlist({
        cartId,
        itemId: item.itemId,
      });

      if (response?.status === "success") {
        updateItems([item.name]);
        showAlert(
          localization.messages.cart.moveToWishlistSuccess ?? response.message,
          "success"
        );
        await refetchCartDetails();
      } else {
        showAlert(localization.messages.cart.moveToWishlistError, "error");
      }
    } catch (error) {
      console.error("Error moving product to wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
    }
  };

  return {
    createCart,
    fetchCartDetails,
    cartDetails,
    isLoading,
    handleQuantityChange,
    itemQuantities,
    updateQuantity,
    isQuantityUpdating,
    alert,
    clearAlert,
    clearCustomerCart,
    isClearCartLoading,
    removeItemFromCart,
    moveItemToWishlist,
  };
};
