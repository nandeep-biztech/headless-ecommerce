import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { CartAPI } from "headless-api-wrapper-types";
import { CartShippingFormData } from "headless-ui-components";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

export interface CartDetailsType {
  items: CartAPI.Item[];
  orderSummary: CartAPI.OrderSummary | null;
}

interface CartContextType {
  cartDetails: CartDetailsType;
  isLoading: boolean;
  cartId: string | null;
  refetchCartDetails: () => Promise<void>;
  generateCartId: () => Promise<void>;
  refetchCartTotal: (data: CartShippingFormData) => Promise<void>;
}

interface CartContextProviderProps {
  children: React.ReactNode;
  cartDetails: CartDetailsType;
  isLoading: boolean;
  fetchCartDetails: () => Promise<void>;
  createCart: () => Promise<void>;
  fetchCartTotal: (data: CartShippingFormData) => Promise<void>;
}

const cartContext: CartContextType = {
  cartDetails: {
    items: [],
    orderSummary: null,
  },
  isLoading: false,
  cartId: null,
  refetchCartDetails: () => Promise.resolve(void 0),
  generateCartId: () => Promise.resolve(void 0),
  refetchCartTotal: () => Promise.resolve(void 0),
};

export const CartContext = createContext<CartContextType>(cartContext);

export const useCartDetails = () => useContext(CartContext);

export const CartProvider = ({
  children,
  cartDetails,
  isLoading,
  fetchCartDetails,
  fetchCartTotal,
  createCart,
}: CartContextProviderProps) => {
  const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);

  const generateCartId = useCallback(async () => {
    await createCart();
  }, [createCart]);

  const refetchCartDetails = useCallback(async () => {
    await fetchCartDetails();
  }, [fetchCartDetails]);

  const refetchCartTotal = useCallback(
    async (data: CartShippingFormData) => {
      await fetchCartTotal(data);
    },
    [fetchCartTotal]
  );

  const value = useMemo(() => {
    return {
      cartDetails: cartDetails,
      isLoading,
      cartId,
      refetchCartDetails,
      generateCartId,
      refetchCartTotal,
    };
  }, [
    cartDetails,
    isLoading,
    cartId,
    generateCartId,
    refetchCartDetails,
    refetchCartTotal,
  ]);

  useEffect(() => {
    (async () => {
      await refetchCartDetails();
    })();
  }, [cartId, refetchCartDetails]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
