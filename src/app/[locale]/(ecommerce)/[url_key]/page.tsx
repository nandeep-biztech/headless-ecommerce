import { fetchCategoryDetails } from "@/actions/categories";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import CategoryProductList from "@/components/ProductList/CategoryProductList";
import FrequentlyAskedQuestionsSkeleton from "@/components/FrequentlyAskedQuestionsSkeleton";
import BlogSkeleton from "@/components/BlogSkeleton";

// Dynamic imports with more specific loading states
const FrequentlyAskedQuestions = dynamic(
  () => import("@/components/FrequentlyAskedQuestions"),
  {
    ssr: false, // Disable SSR for this component
    loading: () => <FrequentlyAskedQuestionsSkeleton />,
  }
);

const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false, // Disable SSR for this component
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

export async function generateMetadata({
  params,
}: {
  params: { url_key: string };
}): Promise<Metadata> {
  const lDic = await getLocaleDictionary();
  const { data } = await fetchCategoryDetails({ categoryUrl: params.url_key });

  if (!data?.categoryDetail) {
    return {
      title: lDic.general.comingSoon,
      description: lDic.messages.search.searchNoResults,
    };
  }

  return {
    title: data?.categoryDetail?.metaTitle ?? data?.categoryDetail?.name,
    description:
      data?.categoryDetail?.metaDescription ?? data?.categoryDetail?.name,
    keywords: data?.categoryDetail?.metaKeywords ?? data?.categoryDetail?.name,
  };
}

const ProductListPage = async ({ params }: { params: { url_key: string } }) => {
  const lDic = await getLocaleDictionary();

  return (
    <>
      <CategoryProductList urlKey={params.url_key} localization={lDic} />
      <Suspense fallback={<FrequentlyAskedQuestionsSkeleton />}>
        <FrequentlyAskedQuestions />
      </Suspense>
      <Suspense fallback={<BlogSkeleton containerClass="container-small" />}>
        <Blog
          localization={{
            blogs: lDic.general.blogs,
            categories: lDic.general.categories,
            readMore: lDic.general.readMore,
            viewAllBlogs: lDic.general.viewAllBlogs,
          }}
          containerClass="container-small"
        />
      </Suspense>
    </>
  );
};

export default ProductListPage;
