import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCart } from "@/hooks/useCart";
import { CartAPI } from "headless-api-wrapper-types";
import { CartShippingFormData } from "headless-ui-components/Cart";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

export interface CartDetailsType {
  cartCount: number;
  subtotal: string;
  subtotalInclTax: string;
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
}

const cartContext: CartContextType = {
  cartDetails: {
    cartCount: 0,
    subtotal: '$0.00',
    subtotalInclTax: '$0.00',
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

export const CartProvider = ({ children }: CartContextProviderProps) => {
  const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
  const {
    isLoading,
    cartDetails,
    fetchCartDetails,
    createCart,
    fetchCartTotal,
  } = useCart();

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
