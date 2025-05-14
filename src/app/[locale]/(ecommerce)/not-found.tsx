"use client";

import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSEODetails } from "@/hooks/useSEODetails";
import Link from "next/link";
import { useEffect } from "react";

const NotFound = () => {
  const { localization, storeURL } = useLocalization();
  const homeUrl = `${storeURL}${ROUTES.HOME}`;
  const { setSEODetails } = useSEODetails();

  useEffect(() => {
    setSEODetails({
      metaTitle: `404 ${localization.general.pageNotFound}`,
      metaDescription: `404 ${localization.general.pageNotFound}`,
      metaKeywords: `404 ${localization.general.pageNotFound}`,
    });
  }, [localization.general.pageNotFound, setSEODetails]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-190px)] !px-5">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="mt-4 text-lg text-gray-600">
        {localization.general.pageNotFound}
      </p>
      <p className="mt-2 text-gray-500">
        {localization.general.pageNotFoundDescription}
      </p>
      <Link
        href={homeUrl}
        className="btn btn-primary w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in mt-6"
      >
        {localization.general.backToHome}
      </Link>
    </div>
  );
};

export default NotFound;
