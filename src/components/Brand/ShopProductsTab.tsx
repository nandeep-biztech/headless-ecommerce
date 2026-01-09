"use client";

import BrandListLayout from "./BrandListLayout";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI, WidgetAPI } from "headless-api-wrapper-types";
import {
  CategoryType,
  FeaturedProducts,
} from "headless-artist-marketplace/Brand";
import "@/app/custom-swiper.css";
import { useLocalization } from "@/contexts/LocalizationContext";
import { API_ROUTES } from "@/constants/apiRoutes";

interface ShopProductsTabProps {
  brandDetail: ArtistMarketplaceAPI.GetBrandDetailResult;
  productCardConfig: (product: ProductAPI.Product) => ProductCardProps;
  getBrandFeaturedProducts: (
    payload: ArtistMarketplaceAPI.GetBrandFeaturedProductsRequest
  ) => Promise<ArtistMarketplaceAPI.GetBrandFeaturedProductsResponse>;
  searchParams: URLSearchParams;
  currencySettings: WidgetAPI.Currency;
  locale: string;
  productListInitialCategoriesShown: number;
  changeUrl: (url: string) => void;
  findCategoryById: (
    categories: CategoryType[],
    targetId: string
  ) => CategoryType | undefined;
  validateLocale: (locale: string) => string;
  defaultCurrency?: string;
}

const ShopProductsTab = ({
  brandDetail,
  productCardConfig,
  getBrandFeaturedProducts,
  searchParams,
  currencySettings,
  locale,
  productListInitialCategoriesShown,
  changeUrl,
  findCategoryById,
  validateLocale,
  defaultCurrency,
}: ShopProductsTabProps) => {
  const { localization } = useLocalization();

  return (
    <>
      <FeaturedProducts
        brandUrlKey={brandDetail.artist.brandPageUrlKey}
        productCardConfig={productCardConfig}
        getBrandFeaturedProducts={getBrandFeaturedProducts}
        title={localization.products.featuredProducts}
        getBrandFeaturedProductsUrl={API_ROUTES.GET_BRAND_FEATURED_PRODUCTS}
      />
      <section
        className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]"
        id="brand-list-layout"
      >
        <BrandListLayout
          brandDetail={brandDetail}
          brandUrlKey={brandDetail.artist.brandPageUrlKey}
          searchParams={searchParams}
          currencySettings={currencySettings}
          locale={locale}
          productListInitialCategoriesShown={productListInitialCategoriesShown}
          changeUrl={changeUrl}
          findCategoryById={findCategoryById}
          validateLocale={validateLocale}
          defaultCurrency={defaultCurrency}
        />
      </section>
    </>
  );
};

export default ShopProductsTab;
