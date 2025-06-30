import { getQuoteDetails } from '@/actions/quote';
import QuoteDetailLayout from '@/components/Quotes/QuoteDetailLayout';
import { ROUTES } from '@/constants/route';
import { QuoteAPI } from 'headless-api-wrapper-types';
import { redirect } from 'next/navigation';
import React from 'react'

const QuoteDetailPage = async (props: {
  params: Promise<{ quoteId: number }>;
}) => {
  const params = await props.params;

  const response:QuoteAPI.QuoteDetailResponse = await getQuoteDetails({
    quoteId: params.quoteId
  });

  if (!response.data) {
    redirect(ROUTES.MYACCOUNT_QUOTES);
  }

  return (
    <QuoteDetailLayout
      response={response}
    />
  )
}

export default QuoteDetailPage
