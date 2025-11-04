"use client";

import MyDesignListLayout from "@/components/MyAccount/MyDesignListLayout";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";

const MyAccountDesign = () => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.customer.account.myDesigns,
    metaDescription: localization.customer.account.myDesigns,
    metaKeywords: localization.customer.account.myDesigns,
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
