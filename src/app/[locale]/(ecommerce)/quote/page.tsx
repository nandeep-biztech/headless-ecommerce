import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";
import CustomerQuoteView from "./CustomerQuoteView";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.quote.quoteCart,
    description: lDic.quote.quoteCart,
  };
};

const CustomerQuote = () => {
  return <CustomerQuoteView />;
};

export default CustomerQuote;
