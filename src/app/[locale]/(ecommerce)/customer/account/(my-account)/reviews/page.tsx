import ReviewListing from "@/components/MyAccount/ReviewListing";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";
import React from "react";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.reviews.title,
    description: lDic.customer.reviews.title,
  };
};
const MyAccountReviews = async () => {
  const lDic = await getLocaleDictionary();
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b pb-3 lg:pb-5">
          {lDic.customer.reviews.title}
        </h3>
        <ReviewListing />
      </div>
    </div>
  );
};

export default MyAccountReviews;
