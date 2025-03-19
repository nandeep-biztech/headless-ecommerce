"use client";
import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import Link from "next/link";

const ContinueShoppingButton = ({
  isCancel = false,
}: {
  isCancel?: boolean;
}) => {
  const { storeURL, localization } = useLocalization();
  const { isLoggedIn } = useCustomerInfo();
  return (
    (!isLoggedIn || isCancel) && (
      <div className="max-[767px]:w-full mt-5">
        <Link
          href={`${storeURL}${ROUTES.HOME}`}
          title={localization.general.continueShopping}
          className="btn btn-primary block uppercase bg-transparent w-full !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
        >
          <i className="fa fa-chevron-left mr-2 text-sm"></i>
          <span>{localization.general.continueShopping}</span>
        </Link>
      </div>
    )
  );
};

export default ContinueShoppingButton;
