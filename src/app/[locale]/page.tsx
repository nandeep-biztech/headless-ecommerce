import { getLocaleDictionary } from "@/modules/translation";
import { SettingsAPI } from "headless-api-wrapper-types";
import React, { JSX, Suspense } from "react";
import RenderHtml from "@/components/RenderHtml";
import { fetchSettings } from "@/actions/settings";
import { getCMSPage } from "@/actions/widget";
import { homePageIdentifierConfig } from "@/utils/validation";
import { Metadata } from "next";
import Banner from "@/components/HomePage/Banner";
import FeaturedCategoriesContainer from "@/components/HomePage/FeaturedCategoriesContainer";
import BrandedProductsContainer from "@/components/HomePage/BrandedProductsContainer";
import BlogContainer from "@/components/Blog/BlogContainer";
import GenericComponentContainer from "@/components/HomePage/GenericComponentContainer";
import BannerSkeleton from "@/components/HomePage/BannerSkeleton";
import ProductBlockContainer from "@/components/ProductBlock/ProductBlockContainer";
import FeaturedProductContainerWrapper from "@/headless-artist-marketplace/components/FeaturedProductContainerWrapper";
import FeaturedArtistContainerWrapper from "@/headless-artist-marketplace/components/FeaturedArtistContainerWrapper";
import FeaturedArtworksContainerWrapper from "@/headless-artist-marketplace/components/FeaturedArtworksContainerWrapper";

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
  const [lDic, settings] = await Promise.all([
    getLocaleDictionary(),
    fetchSettings(),
  ]);

  const response = await getCMSPage({
    urlKey: settings.data?.homePageIdentifier ?? homePageIdentifierConfig,
  });

  const defaultTemplate = `
    {{Banner}}
    {{FeaturedCategories}}
    {{promotionalBlock}}
    {{PopularProducts}}
    {{TrendingProducts}}
    {{BrandedProducts}}
    {{NewArrivalProducts}}
    {{proposition}}
    {{Blog}}`;

  const template = response.data?.content || defaultTemplate;

  const knownComponents: Record<string, JSX.Element> = {
    Banner: (
      <Suspense fallback={<BannerSkeleton />}>
        <Banner />
      </Suspense>
    ),
    FeaturedCategories: (
      <FeaturedCategoriesContainer
        localization={{
          categories: lDic.general.categories,
        }}
      />
    ),
    PopularProducts: (
      <ProductBlockContainer
        productType="popular"
        blockTitle={lDic.products.popularProducts}
      />
    ),
    TrendingProducts: (
      <ProductBlockContainer
        productType="trending"
        blockTitle={lDic.products.trendingProducts}
      />
    ),
    BrandedProducts: (
      <BrandedProductsContainer
        localization={{
          brandedProductsTitle: lDic.general.brandedProducts,
        }}
      />
    ),
    NewArrivalProducts: (
      <ProductBlockContainer
        productType="newArrivals"
        blockTitle={lDic.products.newArrivalProducts}
      />
    ),
    FeaturedProducts: <FeaturedProductContainerWrapper />,
    FeaturedArtists: <FeaturedArtistContainerWrapper />,
    FeaturedArtworks: <FeaturedArtworksContainerWrapper />,
    Blog: <BlogContainer />,
  };

  const regex = /{{\s*(\w+)\s*}}/g;
  const componentKeys: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(template)) !== null) {
    componentKeys.push(match[1]);
  }

  const components: Record<string, JSX.Element | string> = {};

  for (const key of componentKeys) {
    if (knownComponents[key]) {
      components[key] = knownComponents[key];
    } else {
      components[key] = <GenericComponentContainer name={key} />;
    }
  }

  return <RenderHtml htmlContent={template} components={components} />;
};

export default page;
