import React from "react";
import { getLocaleDictionary } from "@/modules/translation";
import { Metadata } from "next";
import AddressLayout from "@/components/Address/AddressLayout";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.customer.account.address,
    description: lDic.customer.account.address,
  };
};
const MyAccountAddress = async () => {
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <AddressLayout isDefault={0} />
      </div>
    </div>
  );
};

export default MyAccountAddress;
