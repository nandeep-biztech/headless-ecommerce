import CartPageSkeleton from "@/components/CartPageSkeleton";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";

import dynamic from "next/dynamic";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.cart.shoppingCart,
    description: lDic.cart.shoppingCart,
  };
};

const CustomerCartView = dynamic(
  () => import("@/components/Cart/CustomerCartView"),
  {
    loading: () => <CartPageSkeleton />,
  }
);

const CustomerCart = () => {
  return <CustomerCartView />;
};

export default CustomerCart;
