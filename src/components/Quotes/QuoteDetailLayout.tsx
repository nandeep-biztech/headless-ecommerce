"use client";

import { PRINTING_ROUTES, ROUTES } from '@/constants/route';
import { useLocalization } from '@/contexts/LocalizationContext';
import { useSEODetails } from '@/hooks/useSEODetails';
import { QuoteAPI } from 'headless-api-wrapper-types';
import { redirect } from 'next/navigation';
import React, { useEffect } from 'react';
import { formatDate, generateRoute } from '@/utils/helpers';
import Link, { LinkProps } from 'next/link';
import { QuoteDetailBody, QuoteDetailHeader } from 'headless-ui-components/Quote';
import { useSetting } from '@/contexts/SettingContext';
import QuoteApproveReject from './QuoteApproveReject';
import QuoteCommentSection from './QuoteCommentSection';

interface QuoteDetailLayoutProps {
  response: QuoteAPI.QuoteDetailResponse
}

const LinkComponent = (props: LinkProps) => <Link {...props} />;

const QuoteDetailLayout = ({
  response
}: QuoteDetailLayoutProps) => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const { orderDetailTaxSettings } = useSetting();
  const quoteDetails = response.data;
  const quoteDetailsItems = quoteDetails?.items;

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
    <>
      <QuoteDetailHeader
        quoteDetails={{
          status: quoteDetails.status,
          quoteId: quoteDetails.quoteId,
          createdAt: formatDate(quoteDetails.date),
        }}
        localization={{
          quote: localization.quote.quote,
          status: localization.orderDetails.status,
          createdAt: localization.orderDetails.createdAt,
          printQuote: localization.quote.printQuote,
        }}
        LinkComponent={LinkComponent}
        printQuoteDetailsRoute={generateRoute(
          PRINTING_ROUTES.PRINT_QUOTE,
          {
            quoteId: quoteDetails.quoteId,
          }
        )}
      />
      <QuoteDetailBody
        response={response}
        localization={{
          productName: localization.orderDetails.productName,
          price: localization.orderDetails.price,
          qty: localization.orderDetails.qty,
          subtotal: localization.orderDetails.subtotal,
          tax: localization.orderDetails.tax,
          grandTotal: localization.orderDetails.grandTotal,
        }}
        taxSettings={orderDetailTaxSettings}
      />
      <QuoteApproveReject
        quoteId={quoteDetails.quoteId}
        localization= {{
          approveQuote: localization.quote.approveQuote,
          rejectQuote: localization.quote.rejectQuote,
        }}
      />
      <QuoteCommentSection
        quoteId={quoteDetails.quoteId}
      />
    </>
  );
}

export default QuoteDetailLayout
