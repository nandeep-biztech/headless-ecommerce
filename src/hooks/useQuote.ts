import {
  removeQuoteItem,
  submitQuote,
  updateQuoteQuantity,
} from "@/actions/quote";
import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useQuoteDetails } from "@/contexts/QuoteContext";
import { fetchClient } from "@/lib/fetchClient";
import { getFilteredAddress } from "@/utils/helpers";
import { AccountAPI, QuoteAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";

export const useQuote = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isItemRemoving, setIsItemRemoving] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const { alert, showAlert, clearAlert } = useAlert();
  const { refetchQuoteDetails } = useQuoteDetails();
  const { localization } = useLocalization();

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
      const response = await updateQuoteQuantity(itemQuantities);
      if (response?.status === "success") {
        await refetchQuoteDetails();
        showAlert(
          response.message || localization.messages.cart.updateQuantitySuccess,
          "success"
        );
      } else {
        await refetchQuoteDetails();
        showAlert(
          response?.message || localization.cart.updateQuantityError,
          "error"
        );
      }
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
      const response = await removeQuoteItem({
        itemId: itemId,
      });
      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.cart.removeItemSuccess,
          "success"
        );
        await refetchQuoteDetails();
      } else {
        await refetchQuoteDetails();
        showAlert(
          response?.message || localization.messages.cart.removeItemError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error removing item from quote:", error);
    } finally {
      setItemQuantities(null);
      setIsItemRemoving(false);
      setItemsBeingUpdated([]);
    }
  };

  const createQuote = async (
    email: string,
    shippingAddress: AccountAPI.Address
  ) => {
    try {
      setIsQuoteSubmitting(true);
      const payload = {
        shippingAddress: getFilteredAddress(shippingAddress),
        email,
      };
      const response = await submitQuote(payload);

      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.quote.submitSuccess,
          "success"
        );
        await refetchQuoteDetails();
        return response.data;
      } else {
        showAlert(response?.message || localization.general.error, "error");
      }
    } catch (error) {
      console.error("Error creating quote:", error);
      return null;
    } finally {
      setIsQuoteSubmitting(false);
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
    isQuantityUpdating,
    alert,
    clearAlert,
    updateQuantity,
    createQuote,
    isQuoteSubmitting,
  };
};
