"use client";
import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { generateRoute } from "@/utils/helpers";
import Link from "next/link";
import React from "react";

interface Props {
  orderId: string;
}

const ViewOrderButton = ({ orderId }: Props) => {
  const { storeURL, localization } = useLocalization();
  const { isLoggedIn } = useCustomerInfo();
  return (
    isLoggedIn && (
      <div className="max-[767px]:w-full mt-5">
        <Link
          href={`${storeURL}${generateRoute(ROUTES.MYACCOUNT_ORDER_DETAILS, {
            orderId: orderId,
          })}`}
          title={localization.checkout.viewOrder}
          className="btn btn-primary block uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
        >
          <span>{localization.checkout.viewOrder}</span>
        </Link>
      </div>
    )
  );
};

export default ViewOrderButton;
