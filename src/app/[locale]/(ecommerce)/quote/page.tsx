import { getLocaleDictionary } from "@/modules/translation";
import { QuotePageSkeleton } from "headless-rfq";
import { Metadata } from "next";

import dynamic from "next/dynamic";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.quote.quoteCart,
    description: lDic.quote.quoteCart,
  };
};

const CustomerQuoteView = dynamic(() => import("./CustomerQuoteView"), {
  loading: () => <QuotePageSkeleton />,
});

const CustomerQuote = () => {
  return <CustomerQuoteView />;
};

export default CustomerQuote;
