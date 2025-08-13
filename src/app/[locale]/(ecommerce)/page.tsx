import { getBlock } from "@/actions/widget";
import { getLocaleDictionary } from "@/modules/translation";
import { BlockAPI } from "headless-api-wrapper-types";
import React, { JSX } from "react";
import Blog from "@/components/Blog";
import RenderHtml from "@/components/RenderHtml";
import Banner from "@/components/HomePage/Banner";
import FeaturedCategories from "@/components/HomePage/FeaturedCategories";
import PopularProducts from "@/components/HomePage/PopularProducts";
import TrendingProducts from "@/components/HomePage/TrendingProducts";
import BrandedProducts from "@/components/HomePage/BrandedProducts";
import NewArrivalProducts from "@/components/HomePage/NewArrivalProducts";
import GenericComponent from "@/components/HomePage/GenericComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title:
      "Headless eCommerce Storefront with PrintXpand | Fast, Flexible & Scalable",
    description:
      "Build a lightning-fast, customizable headless storefront with PrintXpand. Enjoy seamless print-on-demand integration, advanced personalization tools, and scalable performance for your online store.",
    keywords:
      "Headless eCommerce, PrintXpand, print on demand, customizable storefront, headless commerce platform, fast online store, scalable eCommerce, product personalization, POD integration",
  };
};
const page = async () => {
  const lDic = await getLocaleDictionary();
  const response: BlockAPI.GetBlockResponse = await getBlock({
    identifier: "",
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

  const template = response.data?.htmlData || defaultTemplate;

  const knownComponents: Record<string, JSX.Element> = {
    Banner: <Banner />,
    FeaturedCategories: (
      <FeaturedCategories
        localization={{
          categories: lDic.general.categories,
        }}
      />
    ),
    PopularProducts: <PopularProducts productType="popular" />,
    TrendingProducts: <TrendingProducts productType="trending" />,
    BrandedProducts: (
      <BrandedProducts
        localization={{
          brandedProductsTitle: lDic.general.brandedProducts,
        }}
      />
    ),
    NewArrivalProducts: <NewArrivalProducts productType="newArrivals" />,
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
