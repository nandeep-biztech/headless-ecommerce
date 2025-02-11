import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import React from "react";
import ReviewListing from "./ReviewListing";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.account.reviews,
    description: lDic.customer.account.reviews,
  };
};
const MyAccountReviews = async () => {
  const lDic = await getLocaleDictionary();
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
          {lDic.customer.account.reviews}
        </h3>
        <ReviewListing />
      </div>
    </div>
  );
};

export default MyAccountReviews;
