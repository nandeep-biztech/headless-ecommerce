"use client";

import React from "react";
import { Button } from "headless-ui-components/Utilities/Button";
import * as Popover from "@radix-ui/react-popover";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useAppConfig } from "headless-ui-components";
import { usePathname } from "next/navigation";

interface BrandProfileHeaderProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
}

const BrandProfileHeader = ({ brandDetail }: BrandProfileHeaderProps) => {
  const { LinkComponent, localization, storeURL } = useAppConfig();
  const pathname = usePathname();

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;

  const shareTitle = `${brandDetail.artist.name} - Artist Profile`;

  return (
    <div className="text-center px-4 mt-14 md:mt-0">
      <div className="container container-small relative flex flex-col md:flex md:flex-col">
        <div className="flex justify-center md:justify-end mt-5 mb-1 order-1 md:order-none">
          <Popover.Root>
            <Popover.Trigger>
              <Button
                title="Share"
                className="btn-common mx-auto block w-max border border-primary text-primary py-1 px-5 min-h-max"
              >
                <i className="fa-regular fa-share-from-square mr-1 text-primary"></i>
                <span className="text-primary">Share</span>
              </Button>
            </Popover.Trigger>
            <Popover.Content
              side="bottom"
              align="start"
              sideOffset={8}
              className="z-[1000] bg-white rounded-lg shadow-lg p-4 focus:outline-none min-w-[200px] border border-gray-200"
            >
              <SocialMediaSharable
                LinkComponent={LinkComponent}
                url={shareUrl}
                title={shareTitle}
                localization={localization.socialMediaShare}
                isMobile={false}
                className="py-2"
              />
              <Popover.Arrow className="fill-white" />
            </Popover.Content>
          </Popover.Root>
        </div>
        <h1 className="text-2xl font-semibold">{brandDetail.artist.name}</h1>
        <p className="text-sm text-gray-500 mt-1 flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
          Joined {brandDetail.artist.joinedDate}
          <span className="w-1 h-1 bg-black rounded-full inline-block"></span>
          {brandDetail.artist.numberOfArtworks} Designs
        </p>
      </div>
    </div>
  );
};

export default BrandProfileHeader;
