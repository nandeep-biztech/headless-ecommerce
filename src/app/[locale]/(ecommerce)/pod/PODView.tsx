import React from "react";
import dynamic from "next/dynamic";
import PropositionBlock from "./PropositionBlock";
import GenericComponent from "./GenericComponent";
import RenderHtml from "@/components/RenderHtml";
import { getLocaleDictionary } from "@/utils/dictionaries";
import PopularProducts from "../popular-products/PopularProducts";
import TrendingProducts from "../trending-products/TrendingProducts";
import BrandedProducts from "../products/BrandedProducts";
import NewArrivalProducts from "../new-arrival-products/NewArrivalProducts";
import Blog from "@/components/Blog";
import FeaturedCategorySkeleton from "../categories/FeaturedCategorySkeleton";
import categoryProps from "../categories/categoryProps";
import BannerSkeleton from "../banner/BannerSkeleton";
import { StaticBlockType } from "@/actions/widget";

const Banner = dynamic(() => import("../banner/Banner"), {
  loading: () => <BannerSkeleton />,
});

const FeaturedCategories = dynamic(() => import("../categories/FeaturedCategories"), {
  loading: () => <FeaturedCategorySkeleton length={6} {...categoryProps} />,
});

const PODView = async() => {
  const lDic = await getLocaleDictionary();
  const template = `
  {{Banner}}
  {{FeaturedCategories}}
  {{promotionalBlock}}
  {{PopularProducts}}
  {{TrendingProducts}}
  {{BrandedProducts}}
  {{NewArrivalProducts}}
  {{propositionBlock}}
  {{Blog}}`;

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
      components[key] = <GenericComponent name={key as StaticBlockType} />;
    }
  }

  console.log(components);

  return (
    <RenderHtml htmlContent={template} components={components} />
  );
};

export default PODView;
