"use client";

import React from "react";
import BrandListLayout from "./BrandListLayout";
import FeaturedProducts from "./FeaturedProducts";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

interface ShopProductsTabProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
}

const ShopProductsTab = ({ brandDetail }: ShopProductsTabProps) => {
  return (
    <>
      <FeaturedProducts brandUrlKey={brandDetail.artist.brandPageUrlKey} />
      <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <BrandListLayout
          brandId={brandDetail.artist.id}
          brandUrlKey={brandDetail.artist.brandPageUrlKey}
        />
      </section>
    </>
  );
};

export default ShopProductsTab;
