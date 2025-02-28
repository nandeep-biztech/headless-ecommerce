import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";

import CustomerCheckoutView from "./CustomerCheckoutView";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.checkout.checkout,
    description: lDic.checkout.checkout,
  };
};
const CustomerCheckout = () => {
  return <CustomerCheckoutView />;
};

export default CustomerCheckout;
