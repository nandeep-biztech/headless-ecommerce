import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import { useRouter } from 'nextjs-toploader/app';
import React from "react";

const EmptyWishlist = () => {
  const { localization, storeURL } = useLocalization();
  const router = useRouter();

  return (
    <div className="flex flex-wrap text-center py-10">
      <div className="flex-1">
        <Image
          src="/images/empty-wishlist.svg"
          alt={localization.messages.wishlist.emptyWishlist}
          width={300}
          height={300}
          priority={false}
          loading="lazy"
          className="mx-auto mb-5"
        />
        <p className="text-lightgray mt-1">
          {localization.messages.wishlist.emptyWishlist}
        </p>
        <div className="max-[767px]:w-full mt-5">
          <button
            title={localization.general.backToHome}
            className="btn btn-primary uppercase bg-transparent w-full md:w-auto !px-6 border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            onClick={() => router.push(`${storeURL}${ROUTES.HOME}`)}
          >
            <i className="fa fa-chevron-left mr-2 text-sm"></i>
            <span>{localization.general.backToHome}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmptyWishlist;
