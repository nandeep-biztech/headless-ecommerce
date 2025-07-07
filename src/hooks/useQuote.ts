import {
  addCommentToQuote,
  addProductToQuote,
  clearQuote,
  fetchCommentOfQuote,
  getQuoteItem,
  handleQuoteApproveReject,
  removeQuoteItem,
  submitQuote,
  updateQuoteQuantity,
} from "@/actions/quote";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useQuoteDetails } from "@/contexts/QuoteContext";
import { fetchClient } from "@/lib/fetchClient";
import { generateRoute, getFilteredAddress } from "@/utils/helpers";
import { AccountAPI, QuoteAPI } from "headless-api-wrapper-types";
import { CartWishListFormData } from "headless-ui-components/Cart/CartForm";
import { AlertType, useAlert } from "headless-ui-components/Utilities/Alert";
import { useCallback, useState } from "react";
import { useRouter } from "nextjs-toploader/app";
import { QuoteCommentFormData } from "headless-ui-components/Quote";
import { useSearchParams } from "next/navigation";

export const useQuote = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isItemRemoving, setIsItemRemoving] = useState(false);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [isAddToQuoteLoading, setIsAddToQuoteLoading] = useState(false);
  const [validateQuoteQuantity, setValidateQuoteQuantity] = useState(false);
  const [isClearQuoteLoading, setIsClearQuoteLoading] = useState(false);
  const [isApproveRejectLoading, setIsApproveRejectLoading] = useState(false);
  const [quoteComments, setQuoteComments] = useState<
    QuoteAPI.QuoteCommentListResult | []
  >([]);
  const { alert, showAlert, clearAlert } = useAlert();
  const { refetchQuoteDetails } = useQuoteDetails();
  const { storeURL, localization } = useLocalization();

  const [itemQuantities, setItemQuantities] = useState<Omit<
    QuoteAPI.QuoteItemUpdateRequest,
    "storeId" | "quoteId" | "currencyCode"
  > | null>(null);
  const [itemsBeingUpdated, setItemsBeingUpdated] = useState<number[]>([]);
  const [quoteDetails, setQuoteDetails] = useState<QuoteAPI.QuoteListResult>({
    quoteId: "",
    quoteCount: 0,
    items: [],
  });

  const handleAlertFromQuery = useCallback(() => {
    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");

    // Remove query parameters from the URL after processing
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("alert_type");
    newSearchParams.delete("alert_message");
    router.replace(`?${newSearchParams.toString()}`);

    if (alertType && alertMessage) {
      showAlert(decodeURIComponent(alertMessage), alertType as AlertType);
    }
  }, [searchParams, showAlert, router]);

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
          quoteId: response?.data?.quoteId || "",
        }));
      }
    } catch (error) {
      console.error("Error fetching quote details:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: QuoteAPI.QuoteItem, qty: number) => {
    setValidateQuoteQuantity(false);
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
    setValidateQuoteQuantity(false);
    if (itemQuantities === null) return;
    if (itemQuantities.quoteItem.some((item) => item.qty === 0)) {
      setValidateQuoteQuantity(true);
      return;
    }
    setIsQuantityUpdating(true);
    try {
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

  const clearCustomerQuote = async () => {
    clearAlert();
    setIsClearQuoteLoading(true);
    try {
      const response = await clearQuote();
      if (response?.status === "success") {
        showAlert(
          response.message ||
            localization.messages.quote.clearCustomerCartSuccess,
          "success"
        );
        await refetchQuoteDetails();
      } else {
        await refetchQuoteDetails();
        showAlert(
          response?.message ||
            localization.messages.quote.clearCustomerCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error clearing quote:", error);
    } finally {
      setIsClearQuoteLoading(false);
    }
  };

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

  const addToQuote = (
    data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">,
    reset: () => void,
    isUpdatingQuoteItem: boolean = false
  ) => {
    return handleAddToQuote(data, reset, isUpdatingQuoteItem);
  };

  const handleAddToQuote = async (
    data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">,
    reset?: () => void,
    isUpdatingQuoteItem: boolean = false,
    productUrlKey?: string
  ): Promise<boolean> => {
    clearAlert();

    setIsAddToQuoteLoading(true);

    try {
      const response = await addProductToQuote(data);

      if (response?.status === "success") {
        if (isUpdatingQuoteItem) {
          router.push(
            `${storeURL}${
              ROUTES.QUOTE
            }?alert_type=success&alert_message=${encodeURIComponent(
              response.message ||
                localization.messages.cart.updateCartItemSuccess
            )}`
          );
        } else {
          showAlert(
            response.message || localization.messages.quote.updateQuoteSuccess,
            "success"
          );
        }

        await refetchQuoteDetails();

        if (reset) reset();
        setIsAddToQuoteLoading(false);
        return true;
      }

      if (productUrlKey) {
        const url = `${storeURL}${generateRoute(
          ROUTES.CATEGORY_PRODUCT_CMS_PAGE,
          { urlKey: productUrlKey }
        )}`;
        const separator = url.includes("?") ? "&" : "?";
        const message = encodeURIComponent(
          response?.message || localization.messages.quote.addToQuoteError
        );

        router.push(
          `${url}${separator}alert_type=error&alert_message=${message}`
        );
        return false;
      } else {
        showAlert(
          response?.message || localization.messages.quote.addToQuoteError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error adding product to quote:", error);
      showAlert(localization.messages.quote.addToQuoteError, "error");
    } finally {
      setIsAddToQuoteLoading(false);
    }

    return false;
  };

  const prepareAddToQuotePayload = (
    quoteFormData: CartWishListFormData,
    configurableProduct: { sku: string; id: string },
    qtyEnabledAttribute?: string
  ): Omit<QuoteAPI.QuoteItemAddRequest, "quoteId" | "storeId"> => {
    if (!qtyEnabledAttribute) {
      return {
        items: [
          {
            ...configurableProduct,
            productId: configurableProduct.id,
            qty: quoteFormData.qty,
            attributes: quoteFormData.attributes,
          },
        ],
        options: quoteFormData.options,
        printingMethod: quoteFormData.printingMethod?.map((pm) => ({
          ...pm,
          price: Number(pm.price) || 0,
        })),
      };
    }

    const qtyDrivenAttr = quoteFormData.attributes.find(
      (attr) => attr.optionId === qtyEnabledAttribute
    );
    const quoteItemAttrs = quoteFormData.attributes.filter(
      (attr) => attr.optionId !== qtyEnabledAttribute
    );
    const optionValues = Array.isArray(qtyDrivenAttr?.optionValue)
      ? qtyDrivenAttr.optionValue
      : qtyDrivenAttr?.optionValue
      ? [qtyDrivenAttr.optionValue]
      : [];

    return {
      options: quoteFormData.options,
      printingMethod: quoteFormData.printingMethod?.map((pm) => ({
        ...pm,
        price: Number(pm.price) || 0,
      })),
      items: optionValues.map((optionValueId) => ({
        ...configurableProduct,
        productId: configurableProduct.id,
        qty: qtyDrivenAttr?.qty?.[+optionValueId] ?? quoteFormData.qty,
        attributes: [
          ...quoteItemAttrs,
          {
            optionId: qtyDrivenAttr?.optionId ?? "",
            optionValue: optionValueId,
          },
        ],
      })),
    };
  };

  const addQuoteComment = async (
    data: QuoteCommentFormData,
    reset?: () => void
  ) => {
    clearAlert();
    try {
      const response = await addCommentToQuote({
        ...data,
        files: (data.files || []).filter((file) => file.fileContent) as {
          fileName: string;
          type: string;
          fileContent: string;
        }[],
      });

      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.quote.addToQuoteSuccess,
          "success"
        );
        fetchQuoteComments(data.quoteId);

        if (reset) reset();
        return true;
      }
    } catch (error) {
      console.error("Error adding comment to quote:", error);
      showAlert(localization.messages.quote.addCommentToQuoteError, "error");
    }

    return false;
  };

  const fetchQuoteComments = async (quoteId: number) => {
    try {
      const response = await fetchCommentOfQuote(quoteId);
      if (response?.status === "success") {
        setQuoteComments(response?.data || []);
      }
    } catch (error) {
      console.error("Error fetching comment to quote:", error);
      showAlert(localization.messages.quote.addCommentToQuoteError, "error");
    }
  };

  const handleApproveRejectQuote = async (
    payload: Omit<QuoteAPI.QuoteApproveRequest, "storeId">
  ) => {
    setIsApproveRejectLoading(true);
    try {
      const response = await handleQuoteApproveReject(payload);
      if (response?.status === "success") {
        setIsApproveRejectLoading(false);
        showAlert(
          response.message || localization.messages.quote.addToQuoteSuccess,
          "success"
        );
        router.refresh();

        return true;
      }
    } catch (error) {
      console.error("Error approve/reject  action of quote:", error);
      showAlert(localization.general.error, "error");
    } finally {
      setIsApproveRejectLoading(false);
    }

    return false;
  };

  const fetchQuoteItem = (itemId: number) => {
    return new Promise<QuoteAPI.QuoteItemEditResult | null>(
      async (resolve, reject) => {
        if (isNaN(itemId) || itemId <= 0) {
          itemId = 0;
        }

        try {
          const response = await getQuoteItem({
            quoteItemId: itemId,
          });
          if (response?.status === "success" && response?.data?.qty) {
            resolve(response.data);
            return;
          }

          console.log(
            "storeURL",
            storeURL,
            `${storeURL}${
              ROUTES.QUOTE
            }?alert_type=error&alert_message=${encodeURIComponent(
              localization.messages.quote.quoteItemNotFound
            )}`
          );
          router.push(
            `${storeURL}${
              ROUTES.QUOTE
            }?alert_type=error&alert_message=${encodeURIComponent(
              localization.messages.quote.quoteItemNotFound
            )}`
          );
        } catch (error) {
          console.error("Failed to fetch cart items:", error);
          reject(error);
        }
      }
    );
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
    isAddToQuoteLoading,
    addToQuote,
    handleAddToQuote,
    prepareAddToQuotePayload,
    validateQuoteQuantity,
    clearCustomerQuote,
    isClearQuoteLoading,
    addQuoteComment,
    quoteComments,
    fetchQuoteComments,
    handleApproveRejectQuote,
    isApproveRejectLoading,
    fetchQuoteItem,
    handleAlertFromQuery,
  };
};
