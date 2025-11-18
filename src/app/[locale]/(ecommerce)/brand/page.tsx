"use client";

import { Button } from "headless-ui-components/Utilities/Button";
import Image from "next/image";
import React, { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import * as Tabs from "@radix-ui/react-tabs";
import { ProductCard, useAppConfig } from "headless-ui-components";
import { SocialMediaSharable } from "headless-ui-components/ProductDetails";
import { usePathname } from "next/navigation";
import ProductSlider from "@/components/ProductSlider";
import { ProductAPI } from "headless-api-wrapper-types";
import Link from "next/link";
import { useProductCard } from "@/hooks/useProductCard";
import { ChatBubbleIcon } from "@radix-ui/react-icons";

const Page = () => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("shop-products");
  const { LinkComponent, localization, storeURL } = useAppConfig();
  const pathname = usePathname();

  const { getDefaultConfig } = useProductCard("product-list");

  const featuredProducts = {
    status: "success",
    message: "ok",
    data: {
      featuredProducts: [
        {
          id: 68,
          sku: "MH01",
          name: "Chaz Kangeroo Hoodie",
          price: 0,
          status: 1,
          typeId: "configurable",
          mediaGalleryEntries: [
            {
              id: 84,
              mediaType: "image",
              label: "",
              position: 1,
              disabled: false,
              types: ["image", "small_image", "thumbnail"],
              file: "/m/h/mh01-gray_main_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh01-gray_main_1.jpg",
            },
            {
              id: 85,
              mediaType: "image",
              label: "",
              position: 2,
              disabled: false,
              types: [],
              file: "/m/h/mh01-gray_alt1_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh01-gray_alt1_1.jpg",
            },
            {
              id: 86,
              mediaType: "image",
              label: "",
              position: 3,
              disabled: false,
              types: [],
              file: "/m/h/mh01-gray_back_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh01-gray_back_1.jpg",
            },
          ],
          customAttributes: {
            urlKey: "chaz-kangeroo-hoodie",
            required_options: "0",
            new: false,
            sale: true,
          },
          finalPrice: "52",
          reviewCount: 0,
          rating: 0,
          websiteIds: [1],
          priceWithoutCurrencyCode: 0,
          finalPriceWithoutCurrencyCode: 52,
          discountAmount: null,
          categories: [],
        },
        {
          id: 84,
          sku: "MH02",
          name: "Teton Pullover Hoodie",
          price: 0,
          status: 1,
          typeId: "configurable",
          mediaGalleryEntries: [
            {
              id: 112,
              mediaType: "image",
              label: "",
              position: 1,
              disabled: false,
              types: ["image", "small_image", "thumbnail"],
              file: "/m/h/mh02-black_main_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh02-black_main_1.jpg",
            },
            {
              id: 113,
              mediaType: "image",
              label: "",
              position: 2,
              disabled: false,
              types: [],
              file: "/m/h/mh02-black_alt1_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh02-black_alt1_1.jpg",
            },
            {
              id: 114,
              mediaType: "image",
              label: "",
              position: 3,
              disabled: false,
              types: [],
              file: "/m/h/mh02-black_back_1.jpg",
              url: "http://dev.headless-magento.com/media/catalog/product/m/h/mh02-black_back_1.jpg",
            },
          ],
          customAttributes: {
            urlKey: "teton-pullover-hoodie",
            requiredOptions: "0",
            new: true,
            sale: false,
          },
          finalPrice: "70",
          reviewCount: 0,
          rating: 0,
          websiteIds: [1],
          priceWithoutCurrencyCode: 0,
          finalPriceWithoutCurrencyCode: 70,
          discountAmount: null,
          categories: [],
        },
      ],
    },
  };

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
        <div className="container container-small relative">
          <h1 className="text-2xl font-semibold">Lisa Vierkant</h1>
          <p className="text-sm text-gray-500 mt-1 flex items-center justify-center gap-x-2 gap-y-1 flex-wrap">
            Joined September 2013
            <span className="w-1 h-1 bg-black rounded-full inline-block"></span>
            54 Designs
          </p>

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
                url={currentUrl}
                title={shareTitle}
                localization={localization.socialMediaShare}
                isMobile={false}
                className="py-2"
              />
              <Popover.Arrow className="fill-white" />
            </Popover.Content>
          </Popover.Root>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container container-small mt-8 lg:mt-12">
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
            <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
              <div className="container">
                <h2 className="text-xl 2xl:text-2xl 4xl:text-3xl 4xl:leading-[58px] font-semibold mb-4 xl:mb-8">
                  Featured Collections Patterns
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                  {featuredProducts.data.featuredProducts.map((product) => (
                    <div key={product.id}>
                      <ProductCard
                        ImageComponent={Image}
                        LinkComponent={Link}
                        {...getDefaultConfig(product)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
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
