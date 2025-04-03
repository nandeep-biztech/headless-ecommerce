import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCart } from "@/hooks/useCart";
import { AccountAPI, CartAPI } from "headless-api-wrapper-types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSetting } from "./SettingContext";

export interface CartDetailsType {
  cartCount: number;
  subtotal: string;
  subtotalInclTax: string;
  items: CartAPI.Item[];
  orderSummary: CartAPI.OrderSummary | null;
}

interface CartContextType {
  cartDetails: CartDetailsType;
  shippingAddress: AccountAPI.Address;
  billingAddress: AccountAPI.Address;
  shippingMethod: CartAPI.ShippingMethod;
  paymentMethodCode: string;
  poNumber: string;
  isProceedToCheckout: boolean;
  defaultFormValues: (AccountAPI.Address & CartAPI.ShippingMethod) | null;
  shippingRates: CartAPI.ShippingRate[];
  isLoading: boolean;
  isFetchingCartSummary: boolean;
  isFetchingShippingRates: boolean;
  cartId: string | null;
  hasCartError: boolean;
  refetchCartDetails: () => Promise<void>;
  generateCartId: () => Promise<void>;
  refetchCartTotal: () => Promise<void>;
  setShippingAddressState: (address: Partial<AccountAPI.Address>) => void;
  setBillingAddressState: (address: Partial<AccountAPI.Address>) => void;
  setShippingMethodState: (method: CartAPI.ShippingMethod) => void;
  setPaymentMethodCode: (code: string) => void;
  setPoNumber: (poNumber: string) => void;
  setIsProceedToCheckout: (value: boolean) => void;
  fetchShippingRates: () => Promise<void>;
  fetchSavedCartDetails: () => Promise<void>;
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
    addressId: "",
    firstName: "",
    lastName: "",
    postcode: "",
    countryId: "",
    region: "",
    street: [],
    company: "",
    city: "",
    telephone: "",
    regionId: "",
    isDefaultBilling: false,
    isDefaultShipping: false,
  },
  billingAddress: {
    addressId: "",
    firstName: "",
    lastName: "",
    postcode: "",
    countryId: "",
    region: "",
    street: [],
    company: "",
    city: "",
    telephone: "",
    regionId: "",
    isDefaultBilling: false,
    isDefaultShipping: false,
  },
  shippingMethod: {
    shippingCarrierCode: "",
    shippingMethodCode: "",
  },
  paymentMethodCode: "",
  poNumber: "",
  isProceedToCheckout: false,
  defaultFormValues: null,
  shippingRates: [],
  isLoading: false,
  isFetchingCartSummary: false,
  isFetchingShippingRates: false,
  cartId: null,
  hasCartError: false,
  refetchCartDetails: () => Promise.resolve(void 0),
  generateCartId: () => Promise.resolve(void 0),
  refetchCartTotal: () => Promise.resolve(void 0),
  setShippingAddressState: () => void 0,
  setBillingAddressState: () => void 0,
  setShippingMethodState: () => void 0,
  setPaymentMethodCode: () => void 0,
  setPoNumber: () => void 0,
  setIsProceedToCheckout: () => void 0,
  fetchShippingRates: () => Promise.resolve(void 0),
  fetchSavedCartDetails: () => Promise.resolve(void 0),
};

export const CartContext = createContext<CartContextType>(cartContext);

export const useCartDetails = () => useContext(CartContext);

export const CartProvider = ({ children }: CartContextProviderProps) => {
  const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
  const [hasCartError, setHasCartError] = useState(false);
  const [paymentMethodCode, setPaymentMethodCode] = useState("");
  const [poNumber, setPoNumber] = useState("");
  const [isProceedToCheckout, setIsProceedToCheckout] = useState(false);
  const {
    isLoading,
    isFetchingCartSummary,
    cartDetails,
    fetchCartDetails,
    createCart,
    fetchCartTotal,
    shippingAddress,
    billingAddress,
    shippingMethod,
    setShippingAddressState,
    setBillingAddressState,
    setShippingMethodState,
    fetchShippingRates,
    shippingRates,
    getSavedCartDetails,
    isFetchingShippingRates,
  } = useCart();
  const { shippingOriginSettings } = useSetting();

  const generateCartId = useCallback(async () => {
    await createCart();
  }, [createCart]);

  const refetchCartDetails = useCallback(async () => {
    await fetchCartDetails();
  }, [fetchCartDetails]);

  const refetchCartTotal = useCallback(async () => {
    await fetchCartTotal();
  }, [fetchCartTotal]);

  const fetchSavedCartDetails = useCallback(async () => {
    await getSavedCartDetails();
  }, []);

  const defaultFormValues = useMemo(() => {
    return {
      ...shippingAddress,
      countryId: shippingAddress.countryId || shippingOriginSettings.country,
      shippingMethodCode: shippingMethod.shippingMethodCode,
      shippingCarrierCode: shippingMethod.shippingCarrierCode,
    };
  }, [shippingAddress, shippingMethod, shippingOriginSettings.country]);

  const value = useMemo(() => {
    return {
      cartDetails: cartDetails,
      isLoading,
      isFetchingCartSummary,
      isFetchingShippingRates,
      cartId,
      refetchCartDetails,
      generateCartId,
      refetchCartTotal,
      shippingAddress,
      billingAddress,
      shippingMethod,
      paymentMethodCode: paymentMethodCode,
      setPaymentMethodCode: setPaymentMethodCode,
      poNumber: poNumber,
      setPoNumber: setPoNumber,
      isProceedToCheckout: isProceedToCheckout,
      setIsProceedToCheckout: setIsProceedToCheckout,
      setShippingAddressState,
      setBillingAddressState,
      setShippingMethodState,
      fetchShippingRates: fetchShippingRates,
      shippingRates,
      hasCartError: hasCartError,
      fetchSavedCartDetails,
      defaultFormValues,
    };
  }, [
    cartDetails,
    isLoading,
    isFetchingCartSummary,
    isFetchingShippingRates,
    cartId,
    generateCartId,
    refetchCartDetails,
    refetchCartTotal,
    shippingAddress,
    billingAddress,
    shippingMethod,
    paymentMethodCode,
    setPaymentMethodCode,
    poNumber,
    setPoNumber,
    isProceedToCheckout,
    setIsProceedToCheckout,
    setShippingAddressState,
    setBillingAddressState,
    setShippingMethodState,
    fetchShippingRates,
    shippingRates,
    hasCartError,
    fetchSavedCartDetails,
    defaultFormValues,
  ]);

  useEffect(() => {
    (async () => {
      await refetchCartDetails();
    })();
  }, [cartId, refetchCartDetails]);

  useEffect(() => {
    const itemsWithErrors = cartDetails.items.filter(
      (item) => item.errorMessage && item.errorMessage.trim() !== ""
    );

    if (itemsWithErrors.length > 0) {
      setHasCartError(true);
    }
  }, [cartDetails]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
