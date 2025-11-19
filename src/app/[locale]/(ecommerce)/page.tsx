import { fetchSettings } from "@/actions/settings";
import { getCMSPage } from "@/actions/widget";
import Banner from "@/components/HomePage/Banner";
import BannerSkeleton from "@/components/HomePage/BannerSkeleton";
import { homePageIdentifierConfig } from "@/utils/validation";
import { SettingsAPI } from "headless-api-wrapper-types";
import { Metadata } from "next";
import { Suspense } from "react";

export const generateMetadata = async (): Promise<Metadata> => {
  const settings =
    (await fetchSettings()) ?? ({} as SettingsAPI.SettingsResponse);
  const response = await getCMSPage({
    urlKey: settings.data?.homePageIdentifier ?? homePageIdentifierConfig,
  });

  return {
    title: response.data?.metaTitle ?? response.data?.title,
    description: response.data?.metaDescription ?? response.data?.title,
    keywords: response.data?.metaKeywords ?? response.data?.title,
  };
};

const page = async () => {
  return (
    <Suspense fallback={<BannerSkeleton />}>
      <Banner />
    </Suspense>
  );
};

export default page;
