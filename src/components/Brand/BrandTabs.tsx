import * as Tabs from "@radix-ui/react-tabs";
import ShopProductsTab from "./ShopProductsTab";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { ProductCardProps } from "headless-ui-components/Product";
import { ProductAPI, WidgetAPI } from "headless-api-wrapper-types";
import { CategoryType } from "headless-artist-marketplace/Brand";
import ExploreDesignsTab from "./ExploreDesignsTab";
import { useLocalization } from "@/contexts/LocalizationContext";

interface BrandTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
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

const BrandTabs = ({
  activeTab,
  onTabChange,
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
}: BrandTabsProps) => {
  const { localization } = useLocalization();

  return (
    <div className="container container-small mt-8 lg:mt-12">
      <Tabs.Root
        className="w-full"
        value={activeTab}
        onValueChange={onTabChange}
      >
        <Tabs.List className="flex justify-center border-b border-gray-200 mb-6">
          <Tabs.Trigger
            value="shop-products"
            className="px-4 lg:px-6 py-3 text-sm lg:text-base font-semibold border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary transition-colors"
          >
            {localization.general.shopProductsTabTitle}
          </Tabs.Trigger>
          <Tabs.Trigger
            value="explore-designs"
            className="px-4 lg:px-6 py-3 text-sm lg:text-base font-semibold border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary transition-colors"
          >
            {localization.general.exploreDesignsTabTitle}
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="shop-products" className="mt-6">
          <ShopProductsTab
            brandDetail={brandDetail}
            productCardConfig={productCardConfig}
            getBrandFeaturedProducts={getBrandFeaturedProducts}
            searchParams={searchParams}
            currencySettings={currencySettings}
            locale={locale}
            productListInitialCategoriesShown={
              productListInitialCategoriesShown
            }
            changeUrl={changeUrl}
            findCategoryById={findCategoryById}
            validateLocale={validateLocale}
            defaultCurrency={defaultCurrency}
          />
        </Tabs.Content>

        <Tabs.Content value="explore-designs" className="mt-6">
          <ExploreDesignsTab brandUrlKey={brandDetail.artist.brandPageUrlKey} />
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
};

export default BrandTabs;
