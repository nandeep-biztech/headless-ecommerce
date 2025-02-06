"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { SettingsAPI } from "headless-api-wrapper-types";
import ProductListBreadcrumbsSkeleton from "@/components/ProductList/Skeleton/ProductListBreadcrumbSkeleton";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList"),
  { ssr: false }
);

const ProductDetailPage = dynamic(
  () => import("../product/[url_key]/ProductDetailPage"),
  { ssr: false }
);

const BlogSkeleton = dynamic(() => import("@/components/BlogSkeleton"), {
  ssr: false,
});

const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

const Page = ({ params }: { params: { url_key: string } }) => {
  const [moduleName, setModuleName] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const getModuleData = async () => {
      try {
        const startTime = performance.now(); // Capture start time

        const response: SettingsAPI.IdentifyModuleResponse = await fetchClient
          .endpoint(API_ROUTES.IDENTIFY_MODULE)
          .get({ urlKey: params.url_key });

        const endTime = performance.now(); // Capture end time
        const timeTaken = ((endTime - startTime) / 1000).toFixed(2); // Convert to seconds and round to 2 decimal places
        console.log(`getModuleData : ${timeTaken} seconds`);

        if (isMounted) {
          setModuleName(response.data?.moduleName ?? "notFound");
        }
      } catch (error) {
        if (isMounted) setModuleName("notFound");
        console.error(`Failed to identify page: ${error}`);
      }
    };

    getModuleData();

    return () => {
      isMounted = false;
    };
  }, [params.url_key]);

  if (moduleName == null) {
    return (
      <>
        <ProductListBreadcrumbsSkeleton />
        <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
          <div className="container container-small">
            <div className="min-h-[500px]"></div>
          </div>
        </div>
      </>
    );
  }

  if (moduleName === "notFound") {
    notFound();
  }

  return (
    <>
      {moduleName === "category" && (
        <>
          <CategoryProductList urlKey={params.url_key} />
          <Suspense
            fallback={<BlogSkeleton containerClass="container-small" />}
          >
            <Blog containerClass="container-small" />
          </Suspense>
        </>
      )}

      {moduleName === "product" && <ProductDetailPage params={params} />}
    </>
  );
};

export default Page;
