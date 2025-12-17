"use client";
import { ROUTES } from "@/constants/route";
import { QuoteSuccess } from "headless-rfq/Quote";
import { redirect } from "next/navigation";

interface Props {
  isLoggedIn: boolean;
  quoteId: string;
}

const QuoteSuccessPage = ({ isLoggedIn, quoteId }: Props) => {
  if (!quoteId || quoteId === "0") {
    return redirect(ROUTES.QUOTE);
  }
  return (
    <QuoteSuccess key={quoteId} quoteId={quoteId} isLoggedIn={isLoggedIn} />
  );
};

export default QuoteSuccessPage;
