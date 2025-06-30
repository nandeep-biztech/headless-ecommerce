import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import React from "react";

const EmptyCart = ({
  handleContinueShopping,
  emptyMessage,
}: {
  handleContinueShopping?: () => void;
  emptyMessage: string;
}) => {
  const { localization } = useLocalization();
  return (
    <div className="flex flex-wrap text-center py-10">
      <div className="flex-1">
        <Image
          src="/images/empty-cart.svg"
          alt={emptyMessage}
          width={300}
          height={300}
          priority={false}
          loading="lazy"
          className="mx-auto mb-5"
        />
        <p className="text-lightgray mt-1">{emptyMessage}</p>
        {handleContinueShopping && (
          <div className="max-[767px]:w-full mt-5">
            <button
              title={localization.general.continueShopping}
              className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
              onClick={handleContinueShopping}
            >
              <i className="fa fa-chevron-left mr-2 text-sm"></i>
              <span>{localization.general.continueShopping}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyCart;
