'use client';
import dynamic from "next/dynamic";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList"),
  {
    ssr: false,
  }
);

const Blog = dynamic(() => import("@/components/Blog"));

interface CategoryPageWrapperProps {
  urlKey: string;
}

export default function CategoryPageWrapper({ urlKey }: CategoryPageWrapperProps) {
  return (
    <>
      <CategoryProductList urlKey={urlKey} />
      <Blog containerClass="container-small" />
    </>
  );
}

