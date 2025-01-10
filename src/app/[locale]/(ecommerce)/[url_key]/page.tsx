import { fetchCategoryDetails } from "@/actions/categories";
import { getLocaleDictionary } from "@/utils/dictionaries";
import { Metadata } from "next";
import { getCookie } from "@/utils/cookies";
import FrequentlyAskedQuestions from "@/components/FrequentlyAskedQuestions";
import Blog from "@/components/Blog";
import CategoryProductList from "@/components/ProductList/CategoryProductList";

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
    description: data?.categoryDetail?.metaDescription ?? "",
    keywords: data?.categoryDetail?.metaKeywords ?? "",
  };
}

const ProductListPage = async ({ params }: { params: { url_key: string } }) => {
  const lDic = await getLocaleDictionary();
  const locale = getCookie("CURRENT_LOCALE") ?? process.env.DEFAULT_LOCALE;

  return (
    <>
      <CategoryProductList
        urlKey={params.url_key}
        localization={lDic}
        locale={locale ?? ""}
      />
      <FrequentlyAskedQuestions />
      <Blog
        localization={{
          blogs: lDic.general.blogs,
          categories: lDic.general.categories,
          readMore: lDic.general.readMore,
          viewAllBlogs: lDic.general.viewAllBlogs,
        }}
        containerClass="container-small"
      />
    </>
  );
};

export default ProductListPage;
