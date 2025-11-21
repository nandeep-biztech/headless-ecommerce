"use client";
import { getStatusColor } from "@/constants";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useLogoContext } from "@/contexts/LogoContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import { QuoteAPI } from "headless-api-wrapper-types";
import { PrintQuoteDetails } from "headless-rfq/CustomerQuote";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect } from "react";

interface PrintQuoteDetailProps {
  response: QuoteAPI.QuoteDetailResponse;
  quoteComments: QuoteAPI.QuoteCommentListResult;
}

const PrintDetails = ({ response, quoteComments }: PrintQuoteDetailProps) => {
  const { logo } = useLogoContext();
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
    <PrintQuoteDetails
      response={response}
      quoteComments={quoteComments}
      logo={logo}
      LinkComponent={Link}
      getStatusColor={getStatusColor}
      ImageComponent={Image}
    />
  );
};

export default PrintDetails;
