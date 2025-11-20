"use client";

import React from "react";
import { useState } from "react";
import {
  BrandBanner,
  BrandBannerSkeleton,
  BrandProfileHeader,
  BrandTabs,
} from "@/components/Brand";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

interface BrandDetailPageProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
}

const BrandDetailPage = ({ brandDetail }: BrandDetailPageProps) => {
  const [activeTab, setActiveTab] = useState("shop-products");

  return (
    <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <BrandBanner brandDetail={brandDetail} />

      <BrandProfileHeader brandDetail={brandDetail} />

      <BrandTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        brandDetail={brandDetail}
      />
    </section>
  );
};

export default BrandDetailPage;
