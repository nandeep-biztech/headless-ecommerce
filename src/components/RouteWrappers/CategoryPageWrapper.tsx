import dynamic from "next/dynamic";
import CategoryProductListServer from "@/components/ProductList/CategoryProductListServer";

// Below-fold: no SSR, loads after listing so listing LCP/JS aren't blocked
const Blog = dynamic(() => import("@/components/Blog"));

interface CategoryPageWrapperProps {
  urlKey: string;
  searchParams?: {
    pageNumber?: string;
    sortableAttribute?: string;
    sortOrder?: string;
    pageSize?: string;
    view?: string;
    [key: string]: string | string[] | undefined;
  };
}

export default async function CategoryPageWrapper({
  urlKey,
  searchParams = {},
}: CategoryPageWrapperProps) {
  return (
    <>
      <CategoryProductListServer urlKey={urlKey} searchParams={searchParams} />
      <Blog containerClass="container-small" />
    </>
  );
}

