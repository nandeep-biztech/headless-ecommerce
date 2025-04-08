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
    };
  }, [isLoading, quoteDetails]);

  useEffect(() => {
    (async () => {
      await refetchQuoteDetails();
    })();
  }, [refetchQuoteDetails]);

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
};
