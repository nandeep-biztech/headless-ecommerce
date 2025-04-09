import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { QuoteAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";

export const useQuote = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isItemRemoving, setIsItemRemoving] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isClearQuoteLoading, setIsClearQuoteLoading] = useState(false);
  const { clearAlert } = useAlert();
  const [itemQuantities, setItemQuantities] = useState<Omit<
    QuoteAPI.QuoteItemUpdateRequest,
    "storeId" | "quoteId" | "currencyCode"
  > | null>(null);
  const [itemsBeingUpdated, setItemsBeingUpdated] = useState<number[]>([]);
  const [quoteDetails, setQuoteDetails] = useState<QuoteAPI.QuoteListResult>({
    quoteCount: 0,
    items: [],
  });

  const fetchQuoteDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const response: QuoteAPI.QuoteListResponse = await fetchClient
        .endpoint(API_ROUTES.GET_QUOTE)
        .get();
      if (response?.status == "success") {
        setQuoteDetails((prevState) => ({
          ...prevState,
          items: response?.data?.items || [],
          quoteCount: response?.data?.quoteCount || 0,
        }));
      }
    } catch (error) {
      console.error("Error fetching quote details:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: QuoteAPI.QuoteItem, qty: number) => {
    setItemQuantities((prev) => {
      const newItem = {
        itemId: item.itemId,
        qty,
        quoteId: item.quoteId,
      };
      if (prev === null) {
        return {
          quoteItem: [newItem],
        };
      }

      const existingIndex = prev.quoteItem.findIndex(
        (prevItem) => prevItem.itemId === item.itemId
      );

      if (existingIndex !== -1) {
        const updatedQuoteItems = [...prev.quoteItem];
        updatedQuoteItems[existingIndex].qty = qty;
        return { quoteItem: updatedQuoteItems };
      }

      return {
        quoteItem: [...prev.quoteItem, newItem],
      };
    });
  };

  const updateQuantity = useCallback(async () => {
    clearAlert();
    setIsQuantityUpdating(true);
    try {
      if (itemQuantities === null) return;
      setItemsBeingUpdated(itemQuantities.quoteItem.map((item) => item.itemId));
    } catch (error) {
      console.error("Error updating quote:", error);
    } finally {
      setItemQuantities(null);
      setIsQuantityUpdating(false);
      setItemsBeingUpdated([]);
    }
  }, [itemQuantities]);

  const removeItemFromQuote = async (itemId: number) => {
    clearAlert();

    setIsItemRemoving(true);
    setItemsBeingUpdated((prev) => [...prev, itemId]);
    try {
    } catch (error) {
      console.error("Error removing item from quote:", error);
    } finally {
      setItemQuantities(null);
      setIsItemRemoving(false);
      setItemsBeingUpdated([]);
    }
  };

  const clearCustomerQuote = async () => {
    clearAlert();

    setIsClearQuoteLoading(true);
    try {
    } catch (error) {
      console.error("Error clearing quote:", error);
    } finally {
      setIsClearQuoteLoading(false);
    }
  };

  return {
    isLoading,
    fetchQuoteDetails,
    quoteDetails,
    handleQuantityChange,
    removeItemFromQuote,
    itemsBeingUpdated,
    isItemRemoving,
    itemQuantities,
    isClearQuoteLoading,
    clearCustomerQuote,
    isQuantityUpdating,
    updateQuantity,
  };
};
