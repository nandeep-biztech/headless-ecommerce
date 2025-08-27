import CustomerCheckoutView from "@/components/Checkout/CustomerCheckoutView";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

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
