"use client";

import { useState, useCallback } from "react";
import { BrandBanner, BrandProfileHeader, BrandTabs } from "@/components/Brand";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { useProductCard } from "@/hooks/useProductCard";
import { getBrandFeaturedProducts } from "@/headless-artist-marketplace/actions/brand";
import { ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI } from "headless-api-wrapper-types";
import { useAppConfig } from "headless-ui-components";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSetting } from "@/contexts/SettingContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN } from "@/constants";
import { findCategoryById } from "@/utils/category";
import { validateLocale } from "@/utils/currency";
import Cookies from "js-cookie";

interface BrandDetailPageProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
}

const BrandDetailPage = ({ brandDetail }: BrandDetailPageProps) => {
  const { ImageComponent, LinkComponent, storeURL } = useAppConfig();
  const [activeTab, setActiveTab] = useState("shop-products");
  const { getDefaultConfig } = useProductCard("product-list");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { currencySettings } = useSetting();
  const { locale } = useLocalization();
  const router = useRouter();

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}`
      : `${storeURL}${pathname}`;

  const shareTitle = `${brandDetail.artist.name} - Artist Profile`;

  const productCardConfig = useCallback(
    (product: ProductAPI.Product): ProductCardProps => ({
      ImageComponent: ImageComponent,
      LinkComponent: LinkComponent,
      ...getDefaultConfig(product),
    }),
    [getDefaultConfig]
  );

  const changeUrl = useCallback((url: string) => {
    router.push(url, { scroll: false });
  }, []);

  return (
    <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
      <BrandBanner brandDetail={brandDetail} />

      <BrandProfileHeader
        brandDetail={brandDetail}
        shareUrl={shareUrl}
        shareTitle={shareTitle}
      />

      <BrandTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        brandDetail={brandDetail}
        productCardConfig={productCardConfig}
        getBrandFeaturedProducts={getBrandFeaturedProducts}
        searchParams={searchParams}
        currencySettings={currencySettings}
        locale={locale}
        productListInitialCategoriesShown={
          PRODUCT_LIST_INITIAL_CATEGORIES_SHOWN
        }
        changeUrl={changeUrl}
        findCategoryById={findCategoryById}
        validateLocale={validateLocale}
        defaultCurrency={Cookies.get("CURRENT_CURRENCY")}
      />
    </section>
  );
};

export default BrandDetailPage;
