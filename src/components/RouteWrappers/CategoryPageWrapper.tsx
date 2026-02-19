'use client';
import dynamic from "next/dynamic";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList")
);

// Below-fold: no SSR, loads after listing so listing LCP/JS aren't blocked
const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <div className="container-small min-h-[120px]" aria-hidden="true" />,
});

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

