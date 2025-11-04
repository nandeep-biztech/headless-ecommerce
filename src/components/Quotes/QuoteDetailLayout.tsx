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
import QuoteApproveReject from './QuoteApproveReject';
import QuoteCommentSection from './QuoteCommentSection';
import { QUOTE_STATUS } from '@/constants/quote';
import { useQuote } from "@/hooks/useQuote";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { getStatusColor } from "@/constants/order";

interface QuoteDetailLayoutProps {
  response: QuoteAPI.QuoteDetailResponse;
}

const LinkComponent = (props: LinkProps) => <Link {...props} />;

const QuoteDetailLayout = ({ response }: QuoteDetailLayoutProps) => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  const quoteDetails = response.data;

  const {
    isApproveRejectLoading,
    handleApproveRejectQuote,
    alert,
    clearAlert,
  } = useQuote();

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
        printQuoteDetailsRoute={generateRoute(PRINTING_ROUTES.PRINT_QUOTE, {
          quoteId: quoteDetails.quoteId,
        })}
        statusColor={getStatusColor(quoteDetails.status)}
      />
      {alert && (
        <Alert message={alert.message} type={alert.type} onClose={clearAlert} />
      )}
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
        {quoteDetails.statusId === QUOTE_STATUS.PROPOSAL_READY && (
          <QuoteApproveReject
            quoteId={quoteDetails.quoteId}
            localization={{
              approveQuote: localization.quote.approveQuote,
              rejectQuote: localization.quote.rejectQuote,
            }}
            isApproveRejectLoading={isApproveRejectLoading}
            handleApproveRejectQuote={handleApproveRejectQuote}
          />
        )}
      </div>
      <QuoteCommentSection
        quoteId={quoteDetails.quoteId}
        localization={{
          attachment: localization.quote.attachment,
          comment: localization.quote.comment,
          chooseFile: localization.general.chooseFile,
          sendMessage: localization.quote.sendMessage,
          communicationHistory: localization.quote.communicationHistory,
          attachments: localization.quote.attachments,
        }}
        errorLocalization={{
          allowedFiles: localization.errors.general.allowedFiles,
          maxLength: localization.errors.general.maxLength,
          required: localization.errors.general.required,
        }}
      />
    </>
  );
};

export default QuoteDetailLayout
