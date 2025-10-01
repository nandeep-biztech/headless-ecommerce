import { getLocaleDictionary } from "@/modules/translation";
import { SettingsAPI } from "headless-api-wrapper-types";
import React, { JSX, Suspense } from "react";
import { fetchSettings } from "@/actions/settings";
import { getCMSPage } from "@/actions/widget";
import { homePageIdentifierConfig } from "@/utils/validation";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import categoryProps from "@/components/HomePage/categoryProps";

// Dynamic imports with proper loading states
const RenderHtml = dynamic(() => import("@/components/RenderHtml"));
const Banner = dynamic(() => import("@/components/HomePage/Banner"));
const FeaturedCategories = dynamic(
  () => import("@/components/HomePage/FeaturedCategories")
);
const BrandedProducts = dynamic(
  () => import("@/components/HomePage/BrandedProducts")
);
const Blog = dynamic(() => import("@/components/Blog"));
const GenericComponent = dynamic(
  () => import("@/components/HomePage/GenericComponent")
);
const ProductBlock = dynamic(() => import("@/components/ProductBlock"));
const BannerSkeleton = dynamic(
  () => import("@/components/HomePage/BannerSkeleton")
);
const FeaturedCategorySkeleton = dynamic(
  () => import("@/components/HomePage/FeaturedCategorySkeleton")
);
const ProductBlockSkeleton = dynamic(
  () => import("@/components/ProductBlock/ProductBlockSkeleton")
);
const BlogSkeleton = dynamic(() => import("@/components/Blog/BlogSkeleton"));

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
    Banner: (
      <Suspense fallback={<BannerSkeleton />}>
        <Banner />
      </Suspense>
    ),
    FeaturedCategories: (
      <Suspense
        fallback={<FeaturedCategorySkeleton length={6} {...categoryProps} />}
      >
        <FeaturedCategories
          localization={{
            categories: lDic.general.categories,
          }}
        />
      </Suspense>
    ),
    PopularProducts: (
      <Suspense fallback={<ProductBlockSkeleton length={6} />}>
        <ProductBlock
          productType="popular"
          blockTitle={lDic.products.popularProducts}
        />
      </Suspense>
    ),
    TrendingProducts: (
      <Suspense fallback={<ProductBlockSkeleton length={6} />}>
        <ProductBlock
          productType="trending"
          blockTitle={lDic.products.trendingProducts}
        />
      </Suspense>
    ),
    BrandedProducts: (
      <Suspense fallback={<></>}>
        <BrandedProducts
          localization={{
            brandedProductsTitle: lDic.products.brandedProducts,
          }}
        />
      </Suspense>
    ),
    NewArrivalProducts: (
      <Suspense fallback={<ProductBlockSkeleton length={6} />}>
        <ProductBlock
          productType="newArrivals"
          blockTitle={lDic.products.newArrivalProducts}
        />
      </Suspense>
    ),
    Blog: (
      <Suspense fallback={<BlogSkeleton />}>
        <Blog />
      </Suspense>
    ),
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
      components[key] = (
        <Suspense fallback={<BannerSkeleton />}>
          <GenericComponent name={key} />
        </Suspense>
      );
    }
  }

  return (
    <Suspense fallback={<div>Loading homepage...</div>}>
      <RenderHtml htmlContent={template} components={components} />
    </Suspense>
  );
};

export default page;
