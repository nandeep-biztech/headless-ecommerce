import React, { JSX } from "react";
import dynamic from "next/dynamic";
import GenericComponent from "./GenericComponent";
import RenderHtml from "@/components/RenderHtml";
import { getLocaleDictionary } from "@/modules/translation";
import Blog from "@/components/Blog";
import { getBlock, StaticBlockType } from "@/actions/widget";
import { BlockAPI } from "headless-api-wrapper-types";
import BannerSkeleton from "./BannerSkeleton";
import FeaturedCategorySkeleton from "./FeaturedCategorySkeleton";
import categoryProps from "./categoryProps";
import PopularProducts from "./PopularProducts";
import TrendingProducts from "./TrendingProducts";
import BrandedProducts from "./BrandedProducts";
import NewArrivalProducts from "./NewArrivalProducts";

const Banner = dynamic(() => import("@/components/HomePage/Banner"), {
  loading: () => <BannerSkeleton />,
});

const FeaturedCategories = dynamic(
  () => import("@/components/HomePage/FeaturedCategories"),
  {
    loading: () => <FeaturedCategorySkeleton length={6} {...categoryProps} />,
  }
);

const PODView = async () => {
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
      components[key] = <GenericComponent name={key as StaticBlockType} />;
    }
  }

  return <RenderHtml htmlContent={template} components={components} />;
};

export default PODView;
