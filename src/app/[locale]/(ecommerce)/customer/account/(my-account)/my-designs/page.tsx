"use client";

import MyDesignListLayout from "@/components/MyAccount/MyDesignListLayout";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";

const MyAccountDesign = () => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.customer.account.orders,
    metaDescription: localization.customer.account.orders,
    metaKeywords: localization.customer.account.orders,
  });

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <MyDesignListLayout isMyOrderDesign={false} />
      </div>
    </div>
  );
};

export default MyAccountDesign;
