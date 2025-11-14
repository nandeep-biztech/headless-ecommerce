import { ROUTES } from "@/constants/route";
import { redirect } from "next/navigation";
import { QuoteAPI } from "headless-api-wrapper-types";
import PrintTrigger from "@/components/OrderDetail/PrintTrigger";
import { fetchCommentOfQuote, getQuoteDetails } from "@/actions/quote";
import PrintDetails from "./PrintDetails";
const PrintQuoteDetailPage = async (props: {
  params: Promise<{ quoteId: number }>;
}) => {
  const params = await props.params;

  const response: QuoteAPI.QuoteDetailResponse = await getQuoteDetails({
    quoteId: params.quoteId,
  });
  const quoteComments: QuoteAPI.QuoteCommentListResponse =
    await fetchCommentOfQuote(params.quoteId);

  if (!response.data || !quoteComments.data) {
    redirect(ROUTES.MYACCOUNT_QUOTES);
  }

  return (
    <div className="container container-small py-4 md:py-[22px]">
      {Object.keys(response.data).length > 0 && <PrintTrigger />}
      {/* This will trigger print on page load */}
      <PrintDetails
        response={response}
        quoteComments={quoteComments.data}
      />
    </div>
  );
};

export default PrintQuoteDetailPage;
