"use client";

import { Button } from "headless-ui-components/Utilities/Button";
import Image from "next/image";
import React, { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import * as Tabs from "@radix-ui/react-tabs";
import { useAppConfig } from "headless-ui-components";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { usePathname } from "next/navigation";

const Page = () => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("shop-products");
  const { LinkComponent, localization, storeURL } = useAppConfig();
  const pathname = usePathname();

  // Get current URL for sharing
  const currentUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;

  const shareTitle = "Lisa Vierkant - Artist Profile";

  return (
    <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <div className="w-full relative">
        <Image
          src="/images/headless-artist-marketplace/images/brand_page_banner.jpg"
          alt="Banner"
          width={1000}
          height={1000}
          className="w-full h-[200px] lg:h-[300px] object-cover"
        />
        <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2">
          <Image
            src="/images/headless-artist-marketplace/images/brand_page_profile_image.jpg"
            alt="Profile Picture"
            width={100}
            height={100}
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </div>

      <div className="mt-14 text-center px-4">
        <div className="container relative">
          <h1 className="text-2xl font-semibold">Lisa Vierkant</h1>
          <p className="text-sm text-gray-500 mt-1 flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
            Joined September 2013
            <span className="w-1 h-1 bg-black rounded-full inline-block"></span>
            54 Designs
          </p>

          <Popover.Root open={isShareOpen} onOpenChange={setIsShareOpen}>
            <Popover.Trigger asChild>
              <Button
                title="Share"
                className="md:absolute mt-3 md:mt-0 md:-top-8 md:right-5 btn-common btn-primary"
              >
                <i className="fa-regular fa-share-from-square mr-1 text-primary"></i>
                <span>Share</span>
              </Button>
            </Popover.Trigger>

            <Popover.Portal>
              <Popover.Content
                className="z-[1000] bg-white rounded-lg shadow-lg p-4 focus:outline-none min-w-[200px] border border-gray-200"
                side="bottom"
                align="end"
                sideOffset={8}
              >
                <SocialMediaSharable
                  LinkComponent={LinkComponent}
                  url={currentUrl}
                  title={shareTitle}
                  localization={localization.socialMediaShare}
                  isMobile={false}
                  className="py-2"
                />
                <Popover.Close asChild>
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    aria-label="Close"
                  >
                    <i className="fa-solid fa-times text-sm"></i>
                  </button>
                </Popover.Close>
                <Popover.Arrow className="fill-white" />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container mt-8 lg:mt-12">
        <Tabs.Root
          className="w-full"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <Tabs.List className="flex justify-center border-b border-gray-200 mb-6">
            <Tabs.Trigger
              value="shop-products"
              className="px-4 lg:px-6 py-3 text-sm lg:text-base font-semibold border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary transition-colors"
            >
              Shop Products
            </Tabs.Trigger>
            <Tabs.Trigger
              value="explore-designs"
              className="px-4 lg:px-6 py-3 text-sm lg:text-base font-semibold border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary transition-colors"
            >
              Explore Designs
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="shop-products" className="mt-6">
            <div className="text-center py-12">
              <p className="text-gray-500">
                Shop Products content will go here
              </p>
            </div>
          </Tabs.Content>

          <Tabs.Content value="explore-designs" className="mt-6">
            <div className="text-center py-12">
              <p className="text-gray-500">
                Explore Designs content will go here
              </p>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
};

export default Page;
