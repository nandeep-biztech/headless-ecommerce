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
import { usePathname } from "next/navigation";
import { useQuote as useQuoteBase } from "headless-rfq/hooks";

export const useQuoteHookParams = () => {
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
    pathname: usePathname(),
  };
};

export const useQuote = () => {
  const params = useQuoteHookParams();
  return useQuoteBase(params);
};
