import { QUOTE_STATUS } from '@/constants/quote';
import { useQuote } from '@/hooks/useQuote';
import { Alert } from 'headless-ui-components/Utilities/Alert';
import { Button } from 'headless-ui-components/Utilities/Button'
import React from 'react'

interface Props {
  quoteId: number;
  localization: {
    approveQuote: string;
    rejectQuote: string;
  }
}
const QuoteApproveReject = ({
  quoteId,
  localization,
}: Props) => {
  const {
    isApproveRejectLoading,
    handleApproveRejectQuote,
    alert,
    clearAlert,
  } = useQuote();
  const handleQuoteApproveReject = (statusCode: typeof QUOTE_STATUS[keyof typeof QUOTE_STATUS]) => {
    handleApproveRejectQuote({
      quoteId: quoteId,
      status: statusCode
    });
  }

  return (
    <>
      {alert && (
        <Alert
          message={alert.message}
          containerClassName="p-3 my-4 text-sm rounded-md flex items-center justify-between"
          type={alert.type}
          onClose={clearAlert}
        />
      )}
      <div className="flex flex-wrap gap-x-3 w-full md:w-auto max-[767px]:gap-y-2 mt-5">
        <Button
          title={localization.approveQuote}
          className="min-w-32 btn btn-primary uppercase !px-6 flex justify-center items-center transition-all duration-300 ease-in"
          onClick={() => handleQuoteApproveReject(QUOTE_STATUS.APPROVED)}
          spinnerTextColorClassName="*:!text-slate-900"
          loading={isApproveRejectLoading}
          disabled={isApproveRejectLoading}
        >
          <span className={`${isApproveRejectLoading ? "opacity-0" : ""}`}>
            {localization.approveQuote}
          </span>
        </Button>
        <Button
          title={localization.rejectQuote}
          className="min-w-32 flex justify-center items-center !px-6 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
          onClick={() =>
            handleQuoteApproveReject(QUOTE_STATUS.REJECTED_BY_CUSTOMER)
          }
          spinnerTextColorClassName="*:!text-slate-900"
          loading={isApproveRejectLoading}
          disabled={isApproveRejectLoading}
        >
          <span className={`${isApproveRejectLoading ? "opacity-0" : ""}`}>
            {localization.rejectQuote}
          </span>
        </Button>
      </div>
    </>
  );
}

export default QuoteApproveReject
