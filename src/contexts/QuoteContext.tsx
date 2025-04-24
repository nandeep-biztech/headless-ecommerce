import { setQuoteCookie } from "@/actions/quote";
import { useQuote } from "@/hooks/useQuote";
import { QuoteAPI } from "headless-api-wrapper-types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

interface QuoteContextType {
  isLoading: boolean;
  quoteDetails: QuoteAPI.QuoteListResult;
  refetchQuoteDetails: () => Promise<void>;
}

interface QuoteContextProviderProps {
  children: React.ReactNode;
}

const quoteContext: QuoteContextType = {
  isLoading: false,
  quoteDetails: {
    quoteCount: 0,
    items: [],
  },
  refetchQuoteDetails: () => Promise.resolve(void 0),
};

export const QuoteContext = createContext<QuoteContextType>(quoteContext);

export const useQuoteDetails = () => useContext(QuoteContext);

export const QuoteProvider = ({ children }: QuoteContextProviderProps) => {
  const { quoteDetails, isLoading, fetchQuoteDetails } = useQuote();

  const refetchQuoteDetails = useCallback(async () => {
    await fetchQuoteDetails();
  }, [fetchQuoteDetails]);

  const value = useMemo(() => {
    return {
      isLoading,
      quoteDetails: quoteDetails,
      refetchQuoteDetails,
    };
  }, [isLoading, quoteDetails]);

  useEffect(() => {
    (async () => {
      await setQuoteCookie("13");
      await refetchQuoteDetails();
    })();
  }, [refetchQuoteDetails]);

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
};
