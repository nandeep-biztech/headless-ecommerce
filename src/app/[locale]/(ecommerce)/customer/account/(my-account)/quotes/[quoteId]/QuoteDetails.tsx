"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { QuoteAPI } from "headless-api-wrapper-types";
import { useEffect } from "react";

interface QuoteDetailLayoutProps {
  response: QuoteAPI.QuoteDetailResponse;
}

const QuoteDetails = ({ response }: QuoteDetailLayoutProps) => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const quoteDetails = response.data;

  useEffect(() => {
    if (quoteDetails) {
      setSEODetails({
        metaTitle: `${localization.quote.quote} #${quoteDetails.quoteId}`,
        metaDescription: `${localization.quote.quote} #${quoteDetails.quoteId}`,
        metaKeywords: `${localization.quote.quote} #${quoteDetails.quoteId}`,
      });
    }
  }, [quoteDetails, localization.quote.quote, setSEODetails]);

  return "Hello";
};

export default QuoteDetails;
