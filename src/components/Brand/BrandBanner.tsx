"use client";

import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useAppConfig } from "headless-ui-components/contexts";

interface BrandBannerProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
}

const BrandBanner = ({ brandDetail }: BrandBannerProps) => {
  const { ImageComponent } = useAppConfig();
  return (
    <div className="w-full relative">
      <ImageComponent
        src={brandDetail.bannerImage}
        alt={brandDetail.bannerTitle}
        width={1000}
        height={1000}
        className="w-full h-[200px] lg:h-[300px] object-cover"
      />
      <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2">
        <ImageComponent
          src={brandDetail.artist.profileImage}
          alt={brandDetail.artist.name}
          width={100}
          height={100}
          className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
        />
      </div>
    </div>
  );
};

export default BrandBanner;
