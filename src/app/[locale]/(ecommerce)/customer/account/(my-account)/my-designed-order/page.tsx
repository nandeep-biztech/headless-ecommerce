"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import MyDesignListLayout from "../../../../../../../components/MyAccount/MyDesignListLayout";

const MyAccountDesignOrder = () => {
  const { localization } = useLocalization();
  const { setSEODetails } = useSEODetails();
  setSEODetails({
    metaTitle: localization.customer.account.myDesignOrders,
    metaDescription: localization.customer.account.myDesignOrders,
    metaKeywords: localization.customer.account.myDesignOrders,
  });

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <MyDesignListLayout isMyOrderDesign={true} />
      </div>
    </div>
  );
};

export default MyAccountDesignOrder;
