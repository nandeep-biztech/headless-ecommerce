import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { CartAPI } from "headless-api-wrapper-types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

interface CartContextType {
  cartDetails: CartAPI.CartItemResult;
  isLoading: boolean;
  cartId: string | null;
  refetchCartDetails: () => Promise<void>;
  generateCartId: () => Promise<void>;
}

interface CartContextProviderProps {
  children: React.ReactNode;
  cartDetails: CartAPI.CartItemResult;
  isLoading: boolean;
  fetchCartDetails: () => Promise<void>;
  createCart: () => Promise<void>;
}

const cartContext: CartContextType = {
  cartDetails: {
    items: [],
  },
  isLoading: false,
  cartId: null,
  refetchCartDetails: () => Promise.resolve(void 0),
  generateCartId: () => Promise.resolve(void 0),
};

export const CartContext = createContext<CartContextType>(cartContext);

export const useCartDetails = () => useContext(CartContext);

export const CartProvider = ({
  children,
  cartDetails,
  isLoading,
  fetchCartDetails,
  createCart,
}: CartContextProviderProps) => {
  const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);

  const generateCartId = useCallback(async () => {
    await createCart();
  }, [createCart]);

  const refetchCartDetails = useCallback(async () => {
    await fetchCartDetails();
  }, [fetchCartDetails]);

  const value = useMemo(() => {
    return {
      cartDetails: cartDetails,
      isLoading,
      cartId,
      refetchCartDetails,
      generateCartId,
    };
  }, [cartDetails, isLoading, cartId, generateCartId, refetchCartDetails]);

  useEffect(() => {
    (async () => {
      await refetchCartDetails();
    })();
  }, [cartId, refetchCartDetails]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
