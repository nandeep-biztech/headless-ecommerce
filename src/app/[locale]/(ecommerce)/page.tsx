import { getLocaleDictionary } from "@/modules/translation";
import { SettingsAPI } from "headless-api-wrapper-types";
import React, { JSX } from "react";
import RenderHtml from "@/components/RenderHtml";
import { fetchSettings } from "@/actions/settings";
import { getCMSPage } from "@/actions/widget";
import { homePageIdentifierConfig } from "@/utils/validation";
import { Metadata } from "next";
import Banner from "@/components/HomePage/Banner";
import FeaturedCategories from "@/components/HomePage/FeaturedCategories";
import BrandedProducts from "@/components/HomePage/BrandedProducts";
import Blog from "@/components/Blog";
import GenericComponent from "@/components/HomePage/GenericComponent";
import ProductBlock from "@/components/ProductBlock";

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

// Static generation for optimal performance
export const dynamic = "force-static";
export const revalidate = 86400; // Revalidate every day

// Add cache tags for manual revalidation
export const tags = ["homepage"];

const page = async () => {
  const lDic = await getLocaleDictionary();
  const settings =
    (await fetchSettings()) ?? ({} as SettingsAPI.SettingsResponse);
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
    Banner: <Banner />,
    FeaturedCategories: (
      <FeaturedCategories
        localization={{
          categories: lDic.general.categories,
        }}
      />
    ),
    PopularProducts: (
      <ProductBlock
        productType="popular"
        blockTitle={lDic.products.popularProducts}
      />
    ),
    TrendingProducts: (
      <ProductBlock
        productType="trending"
        blockTitle={lDic.products.trendingProducts}
      />
    ),
    BrandedProducts: (
      <BrandedProducts
        localization={{
          brandedProductsTitle: lDic.products.brandedProducts,
        }}
      />
    ),
    NewArrivalProducts: (
      <ProductBlock
        productType="newArrivals"
        blockTitle={lDic.products.newArrivalProducts}
      />
    ),
    Blog: <Blog />,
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
      components[key] = <GenericComponent name={key} />;
    }
  }

  return <RenderHtml htmlContent={template} components={components} />;
};

export default page;
