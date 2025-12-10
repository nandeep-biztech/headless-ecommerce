"use client";

import { getStatusColor } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { QuoteAPI } from "headless-api-wrapper-types";
import { QuoteDetailLayout } from "headless-rfq/CustomerQuote";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect } from "react";

interface QuoteDetailLayoutProps {
  response: QuoteAPI.QuoteDetailResponse;
}

const QuoteDetails = ({ response }: QuoteDetailLayoutProps) => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const quoteDetails = response.data;

  if (!quoteDetails) {
    redirect(ROUTES.MYACCOUNT_QUOTES);
  }

  useEffect(() => {
    if (quoteDetails) {
      setSEODetails({
        metaTitle: `${localization.quote.quote} #${quoteDetails.quoteId}`,
        metaDescription: `${localization.quote.quote} #${quoteDetails.quoteId}`,
        metaKeywords: `${localization.quote.quote} #${quoteDetails.quoteId}`,
      });
    }
  }, [quoteDetails, localization.quote.quote, setSEODetails]);

  return (
    <QuoteDetailLayout
      key={quoteDetails.quoteId}
      response={response}
      LinkComponent={Link}
      getStatusColor={getStatusColor}
    />
  );
};

export default QuoteDetails;
