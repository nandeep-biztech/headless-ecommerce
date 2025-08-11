import QuotePageSkeleton from "@/components/Quote/QuotePageSkeleton";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

import dynamic from "next/dynamic";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.quote.quoteCart,
    description: lDic.quote.quoteCart,
  };
};

const CustomerQuoteView = dynamic(
  () => import("@/components/Quote/CustomerQuoteView"),
  {
    loading: () => <QuotePageSkeleton />,
  }
);

const CustomerQuote = () => {
  return <CustomerQuoteView />;
};

export default CustomerQuote;
