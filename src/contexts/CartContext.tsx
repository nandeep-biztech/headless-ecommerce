import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCart } from "@/hooks/useCart";
import { CartAPI } from "headless-api-wrapper-types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface Address {
  region: string;
  regionId: string;
  regionCode: string;
  countryId: string;
  street: string[];
  postcode?: string;
  city: string;
  telephone?: string;
}

export interface ShippingMethod {
  shippingCarrierCode: string;
  shippingMethodCode: string;
}

export interface CartDetailsType {
  cartCount: number;
  subtotal: string;
  subtotalInclTax: string;
  items: CartAPI.Item[];
  orderSummary: CartAPI.OrderSummary | null;
}

interface CartContextType {
  cartDetails: CartDetailsType;
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  isLoading: boolean;
  isFetchingCartSummary: boolean;
  cartId: string | null;
  refetchCartDetails: () => Promise<void>;
  generateCartId: () => Promise<void>;
  refetchCartTotal: () => Promise<void>;
  setShippingAddress: (address: Partial<Address>) => void;
  setShippingMethod: (method: ShippingMethod) => void;
}

interface CartContextProviderProps {
  children: React.ReactNode;
}

const cartContext: CartContextType = {
  cartDetails: {
    cartCount: 0,
    subtotal: "$0.00",
    subtotalInclTax: "$0.00",
    items: [],
    orderSummary: null,
  },
  shippingAddress: {
    postcode: "",
    countryId: "",
    region: "",
    regionCode: "",
    street: [],
    city: "",
    regionId: "",
  },
  shippingMethod: {
    shippingCarrierCode: "",
    shippingMethodCode: "",
  },
  isLoading: false,
  isFetchingCartSummary: false,
  cartId: null,
  refetchCartDetails: () => Promise.resolve(void 0),
  generateCartId: () => Promise.resolve(void 0),
  refetchCartTotal: () => Promise.resolve(void 0),
  setShippingAddress: () => void 0,
  setShippingMethod: () => void 0,
};

export const CartContext = createContext<CartContextType>(cartContext);

export const useCartDetails = () => useContext(CartContext);

export const CartProvider = ({ children }: CartContextProviderProps) => {
  const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
  const {
    isLoading,
    isFetchingCartSummary,
    cartDetails,
    fetchCartDetails,
    createCart,
    fetchCartTotal,
  } = useCart();

  const [shippingAddress, setShippingAddressState] = useState<Address>({
    postcode: "",
    countryId: "",
    region: "",
    regionCode: "",
    street: [],
    city: "",
    regionId: "",
  });

  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>({
    shippingCarrierCode: "",
    shippingMethodCode: "",
  });

  const generateCartId = useCallback(async () => {
    await createCart();
  }, [createCart]);

  const refetchCartDetails = useCallback(async () => {
    await fetchCartDetails();
  }, [fetchCartDetails]);

  const refetchCartTotal = useCallback(
    async () => {
      await fetchCartTotal();
    },
    [fetchCartTotal]
  );

  const setShippingAddress = useCallback((address: Partial<Address>) => {
    setShippingAddressState((prev) => ({
      ...prev,
      ...address,
    }));
  }, []);

  const value = useMemo(() => {
    return {
      cartDetails: cartDetails,
      isLoading,
      isFetchingCartSummary,
      cartId,
      refetchCartDetails,
      generateCartId,
      refetchCartTotal,
      shippingAddress,
      shippingMethod,
      setShippingAddress,
      setShippingMethod,
    };
  }, [
    cartDetails,
    isLoading,
    isFetchingCartSummary,
    cartId,
    generateCartId,
    refetchCartDetails,
    refetchCartTotal,
    shippingAddress,
    shippingMethod,
    setShippingAddress,
    setShippingMethod,
  ]);

  useEffect(() => {
    (async () => {
      await refetchCartDetails();
    })();
  }, [cartId, refetchCartDetails]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
