import { getBlock } from "@/actions/widget";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { BlockAPI } from "headless-api-wrapper-types";
import React from "react";
import Banner from "./banner/Banner";
import FeaturedCategories from "./categories/FeaturedCategories";
import PopularProducts from "./popular-products/PopularProducts";
import TrendingProducts from "./trending-products/TrendingProducts";
import BrandedProducts from "./products/BrandedProducts";
import NewArrivalProducts from "./new-arrival-products/NewArrivalProducts";
import Blog from "@/components/Blog";
import GenericComponent from "./pod/GenericComponent";
import RenderHtml from "@/components/RenderHtml";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const lDic = await getLocaleDictionary();

  return {
    title: lDic.general.home,
    description: lDic.general.home,
  };
};
const page = async () => {
  const lDic = await getLocaleDictionary();
  const response:BlockAPI.GetBlockResponse = await getBlock({
    identifier: ""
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
    FeaturedCategories: <FeaturedCategories
      localization={{
        categories: lDic.general.categories,
      }}
    />,
    PopularProducts: <PopularProducts productType="popular" />,
    TrendingProducts: <TrendingProducts productType="trending" />,
    BrandedProducts: <BrandedProducts
      localization={{
        brandedProductsTitle: lDic.general.brandedProducts,
      }}
    />,
    NewArrivalProducts: <NewArrivalProducts productType="newArrivals" />,
    Blog: <Blog />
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

  return (
    <RenderHtml htmlContent={template} components={components} />
  );
};

export default page;
