import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import BlogLayout from "@/components/Blog/BlogLayout";
import { identifyModule } from "@/utils/identifyModule";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList"),
  { ssr: false }
);

const ProductDetailPage = dynamic(
  () => import("@/components/ProductDetail/ProductDetailPage"),
  { ssr: false }
);

const CMSPage = dynamic(() => import("@/components/CMSPage/CMSPage"), {
  ssr: false,
});

const BlogSkeleton = dynamic(() => import("@/components/BlogSkeleton"), {
  ssr: false,
});

const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

const Page = async ({ params }: { params: { url_key: string } }) => {
  const moduleName = await identifyModule(params.url_key);

  if (moduleName === "notFound") {
    return notFound();
  }

  switch (moduleName) {
    case "blog":
      return <BlogLayout filterKey={params.url_key} />;
    case "category":
      return (
        <>
          <CategoryProductList urlKey={params.url_key} />
          <Blog containerClass="container-small" />
        </>
      );
    case "product":
      return <ProductDetailPage params={params} />;
    case "page":
      return <CMSPage urlKey={params.url_key} />;
    default:
      return notFound();
  }
};

export default Page;
