import { getQuoteDetails } from "@/actions/quote";
import { ROUTES } from "@/constants/route";
import { QuoteAPI } from "headless-api-wrapper-types";
import { redirect } from "next/navigation";
import React from "react";
import QuoteDetails from "./QuoteDetails";

const QuoteDetailPage = async (props: {
  params: Promise<{ quoteId: number }>;
}) => {
  const params = await props.params;

  const response: QuoteAPI.QuoteDetailResponse = await getQuoteDetails({
    quoteId: params.quoteId,
  });

  if (!response.data || response.data.isOdooQuote === true) {
    redirect(ROUTES.MYACCOUNT_QUOTES);
  }

  return <QuoteDetails response={response} />;
};

export default QuoteDetailPage;
