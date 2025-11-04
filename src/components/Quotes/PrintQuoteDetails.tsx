"use client";

import { useLocalization } from '@/contexts/LocalizationContext';
import { useLogoContext } from '@/contexts/LogoContext';
import { useSEODetails } from '@/hooks/useSEODetails';
import { QuoteAPI } from 'headless-api-wrapper-types';
import React, { useEffect, useMemo } from 'react';
import { QuoteDetailBody, QuoteDetailHeader } from 'headless-ui-components/Quote';
import { redirect } from 'next/navigation';
import { ROUTES } from '@/constants/route';
import { formatDate } from '@/utils/helpers';
import Image from "next/image";
import QuoteCommentListing from './QuoteCommentListing';
import { getStatusColor } from "@/constants";

interface PrintQuoteDetailProps {
  response: QuoteAPI.QuoteDetailResponse;
  quoteComments: QuoteAPI.QuoteCommentListResult;
}
const PrintQuoteDetails: React.FC<PrintQuoteDetailProps> = ({ response, quoteComments }) => {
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

  const logoConfigurations = useMemo(
    () => ({
      url: logo?.image ?? "",
      width: 200,
      height: 200,
      title: logo?.imageAlt ?? "",
    }),
    [logo]
  );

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
        isPrintQuoteVisible={false}
        isDisplayLogo={true}
        logoConfigurations={logoConfigurations}
        ImageComponent={Image}
        statusColor={getStatusColor(quoteDetails.status)}
      />
      <div className="border rounded-lg p-4 lg:p-7">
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
        />
      </div>
      {quoteComments.length > 0 && (
        <div className="border rounded-lg p-4 lg:p-7 mt-12">
          <QuoteCommentListing
            comments={quoteComments}
            localization={{
              communicationHistory: localization.quote.communicationHistory,
              attachments: localization.quote.attachments,
              attachment: localization.quote.attachment,
            }}
          />
        </div>
      )}
    </>
  );
}

export default PrintQuoteDetails
