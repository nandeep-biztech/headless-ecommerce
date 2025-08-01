import { PRODUCT_DETAIL_TABS } from "@/constants";
import {
  ProductAPI,
  CartAPI,
  QuoteAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";
import { useSearchParams } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback,
} from "react";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useQuote } from "@/hooks/useQuote";

interface ProductContext {
  productDetails: {
    sku?: ProductAPI.Product["sku"];
    name?: ProductAPI.Product["name"];
    description?: ProductAPI.Product["customAttributes"]["shortDescription"];
    reviewCount?: ProductAPI.Product["reviewCount"];
    additionalInformation?: ProductAPI.AdditionalInformation;
  } | null;
  setProductDetails: (
    details: {
      sku?: ProductAPI.Product["sku"];
      name?: ProductAPI.Product["name"];
      description?: ProductAPI.Product["customAttributes"]["shortDescription"];
      reviewCount?: ProductAPI.Product["reviewCount"];
      additionalInformation?: ProductAPI.AdditionalInformation;
    } | null
  ) => void;
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  // Cart, Quote, Wishlist item responses
  cartItemResponse: CartAPI.CartItemEditResponse["data"] | null;
  quoteItemResponse: QuoteAPI.QuoteItemEditResult | null;
  wishlistItemResponse: WishlistAPI.WishlistOptionsResponse["data"] | null;
  // Prioritized response for editing
  prioritizedResponse:
    | CartAPI.CartItemEditResponse["data"]
    | QuoteAPI.QuoteItemEditResult
    | WishlistAPI.WishlistOptionsResponse["data"]
    | null;
  setProductDetailEditResponse: (
    response:
      | CartAPI.CartItemEditResponse["data"]
      | QuoteAPI.QuoteItemEditResult
      | WishlistAPI.WishlistOptionsResponse["data"]
      | null
  ) => void;
  // Loading states
  isFetchingCartItem: boolean;
  setIsFetchingCartItem: (loading: boolean) => void;
  // URL parameters
  cartItemId: string;
  wishlistItemId: number;
  quoteItemId: number;
  // Processed data from prioritizedResponse
  customOptionsValues: CartAPI.CartItemOptions[];
  setCustomOptionsValues: React.Dispatch<
    React.SetStateAction<CartAPI.CartItemOptions[]>
  >;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  attributeValues: Record<
    string,
    {
      id: string;
      label: string;
      optionId: string;
      optionValue: string;
    }
  >;
  setAttributeValues: React.Dispatch<
    React.SetStateAction<
      Record<
        string,
        {
          id: string;
          label: string;
          optionId: string;
          optionValue: string;
        }
      >
    >
  >;
  printingMethodValues: QuoteAPI.QuoteItemEditResult["locations"];
  setPrintingMethodValues: React.Dispatch<
    React.SetStateAction<QuoteAPI.QuoteItemEditResult["locations"]>
  >;
}

const contextData: ProductContext = {
  productDetails: null,
  setProductDetails: () => {},
  selectedTab: "",
  setSelectedTab: () => {},
  cartItemResponse: null,
  quoteItemResponse: null,
  wishlistItemResponse: null,
  prioritizedResponse: null,
  setProductDetailEditResponse: () => {},
  isFetchingCartItem: false,
  setIsFetchingCartItem: () => {},
  cartItemId: "",
  wishlistItemId: 0,
  quoteItemId: 0,
  customOptionsValues: [],
  setCustomOptionsValues: () => {},
  quantity: 1,
  setQuantity: () => {},
  attributeValues: {},
  setAttributeValues: () => {},
  printingMethodValues: [],
  setPrintingMethodValues: () => {},
};

const ProductContext = createContext(contextData);

export const useProductContext = (): ProductContext =>
  useContext(ProductContext);

export const ProductProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [productDetails, setProductDetails] = useState<{
    description?: ProductAPI.Product["customAttributes"]["shortDescription"];
    reviewCount?: ProductAPI.Product["reviewCount"];
    additionalInformation?: ProductAPI.AdditionalInformation;
  } | null>(null);

  const [selectedTab, setSelectedTab] = useState<string>(
    PRODUCT_DETAIL_TABS.DESCRIPTION
  );

  // Cart, Quote, Wishlist item responses
  const [cartItemResponse, setCartItemResponse] = useState<
    CartAPI.CartItemEditResponse["data"] | null
  >(null);
  const [quoteItemResponse, setQuoteItemResponse] =
    useState<QuoteAPI.QuoteItemEditResult | null>(null);
  const [wishlistItemResponse, setWishlistItemResponse] = useState<
    WishlistAPI.WishlistOptionsResponse["data"] | null
  >(null);

  // Prioritized response for editing
  const [prioritizedResponse, setPrioritizedResponse] = useState<
    | CartAPI.CartItemEditResponse["data"]
    | QuoteAPI.QuoteItemEditResult
    | WishlistAPI.WishlistOptionsResponse["data"]
    | null
  >(null);

  // Processed data from prioritizedResponse
  const [customOptionsValues, setCustomOptionsValues] = useState<
    CartAPI.CartItemOptions[]
  >([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [attributeValues, setAttributeValues] = useState<
    Record<
      string,
      {
        id: string;
        label: string;
        optionId: string;
        optionValue: string;
      }
    >
  >({});
  const [printingMethodValues, setPrintingMethodValues] = useState<
    QuoteAPI.QuoteItemEditResult["locations"]
  >([]);

  const searchParams = useSearchParams();
  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );
  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );
  const quoteItemId = useMemo(
    () => Number(searchParams.get("quote_item_id")) ?? 0,
    [searchParams]
  );

  // Hooks for fetching data
  const { fetchCartItem, isFetchingCartItem, setIsFetchingCartItem } =
    useCart();
  const { fetchWishlistItem } = useWishlist();
  const { fetchQuoteItem } = useQuote();

  // Ref to track if we've already fetched the edit data
  const hasFetchedEditDataRef = useRef(false);

  const setProductDetailEditResponse = useCallback(
    (
      response:
        | CartAPI.CartItemEditResponse["data"]
        | QuoteAPI.QuoteItemEditResult
        | WishlistAPI.WishlistOptionsResponse["data"]
        | null
    ) => {
      setPrioritizedResponse(response);
    },
    []
  );

  useEffect(() => {
    const fetchData = async () => {
      // If no cart/wishlist/quote item IDs, set loading to false immediately
      if (!cartItemId && !wishlistItemId && !quoteItemId) {
        hasFetchedEditDataRef.current = false; // Reset flag when no items
        return;
      }

      // If we've already fetched the edit data, don't fetch again
      if (hasFetchedEditDataRef.current || isFetchingCartItem) {
        return;
      }

      try {
        setIsFetchingCartItem(true);
        const [cartResponse, quoteResponse, wishlistResponse] =
          await Promise.all([
            cartItemId ? fetchCartItem(cartItemId) : Promise.resolve(null),
            quoteItemId ? fetchQuoteItem(quoteItemId) : Promise.resolve(null),
            wishlistItemId
              ? fetchWishlistItem(wishlistItemId)
              : Promise.resolve(null),
          ]);

        let prioritizedResponse:
          | CartAPI.CartItemEditResponse["data"]
          | QuoteAPI.QuoteItemEditResult
          | WishlistAPI.WishlistOptionsResponse["data"]
          | null = null;
        if (cartItemId && cartResponse) {
          prioritizedResponse = cartResponse;
        } else if (quoteItemId && quoteResponse) {
          prioritizedResponse = quoteResponse;
        } else if (wishlistItemId && wishlistResponse) {
          prioritizedResponse = wishlistResponse;
        }

        setCartItemResponse(cartResponse || null);
        setQuoteItemResponse(quoteResponse || null);
        setWishlistItemResponse(wishlistResponse || null);
        setPrioritizedResponse(prioritizedResponse);

        // Mark that we've successfully fetched the edit data
        hasFetchedEditDataRef.current = true;
      } catch (error) {
        console.error("Error fetching cart/quote/wishlist items:", error);
      } finally {
        setIsFetchingCartItem(false);
      }
    };

    fetchData();
  }, [cartItemId, wishlistItemId, quoteItemId]);

  const value = useMemo(() => {
    return {
      productDetails,
      setProductDetails,
      selectedTab,
      setSelectedTab,
      cartItemResponse,
      quoteItemResponse,
      wishlistItemResponse,
      prioritizedResponse,
      setProductDetailEditResponse,
      isFetchingCartItem,
      setIsFetchingCartItem,
      cartItemId,
      wishlistItemId,
      quoteItemId,
      customOptionsValues,
      setCustomOptionsValues,
      quantity,
      setQuantity,
      attributeValues,
      setAttributeValues,
      printingMethodValues,
      setPrintingMethodValues,
    };
  }, [
    productDetails,
    selectedTab,
    cartItemResponse,
    quoteItemResponse,
    wishlistItemResponse,
    prioritizedResponse,
    isFetchingCartItem,
    cartItemId,
    wishlistItemId,
    quoteItemId,
    customOptionsValues,
    quantity,
    attributeValues,
    printingMethodValues,
  ]);

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};
