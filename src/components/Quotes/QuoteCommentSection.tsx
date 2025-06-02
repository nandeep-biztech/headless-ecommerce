import { useQuote } from '@/hooks/useQuote';
import { QuoteCommentForm } from 'headless-ui-components/Quote'
import { Alert } from 'headless-ui-components/Utilities/Alert';
import React, { useEffect } from 'react'
import QuoteCommentListing from './QuoteCommentListing';

interface Props{
  quoteId: number;
  localization: {
    comment: string;
    sendMessage: string;
    chooseFile: string;
    communicationHistory: string;
    attachments: string;
    attachment: string;
  }
  errorLocalization: {
    allowedFiles: string;
    maxLength: string;
    required: string;
  }
}
const QuoteCommentSection = ({
  quoteId,
  localization,
  errorLocalization,
}: Props) => {
  const {
    quoteComments,
    alert,
    clearAlert,
    addQuoteComment,
    fetchQuoteComments
  } = useQuote();

  useEffect(() => {
    fetchQuoteComments(quoteId);
  }, [quoteId]);
  return (
    <div className='border rounded-lg p-4 lg:p-7 mt-12'>
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
        />
      )}
      <QuoteCommentForm
        quoteId={quoteId}
        localization={localization}
        errorLocalization={errorLocalization}
        onFormSubmit={addQuoteComment}
      />
      <QuoteCommentListing
        comments={quoteComments}
        localization={localization}
      />
    </div>
  )
}

export default QuoteCommentSection
