import {
  addCommentToQuote,
  addProductToQuote,
  clearQuote,
  fetchCommentOfQuote,
  handleQuoteApproveReject,
  removeQuoteItem,
  submitQuote,
  updateQuoteQuantity,
} from "@/actions/quote";
import { useRouter } from "nextjs-toploader/app";
import { useSearchParams } from "next/navigation";
import { useQuote as useQuoteBase } from "headless-rfq";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";

export const useQuoteHookParams = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { storeURL, localization } = useLocalization();

  return {
    actions: {
      addProductToQuote: addProductToQuote,
      updateQuoteQuantity: updateQuoteQuantity,
      clearQuote: clearQuote,
      removeQuoteItem: removeQuoteItem,
      submitQuote: submitQuote,
      addCommentToQuote: addCommentToQuote,
      fetchCommentOfQuote: fetchCommentOfQuote,
      handleQuoteApproveReject: handleQuoteApproveReject,
    },
    router: router,
    searchParams,
    API_ROUTES,
    ROUTES,
    storeURL,
    localization,
  };
};

export const useQuote = () => {
  const params = useQuoteHookParams();
  return useQuoteBase(params);
};
