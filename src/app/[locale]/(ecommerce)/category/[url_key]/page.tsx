import { fetchBreadcrumbCategories } from "@/actions/productList";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";
import { CategoryAPI } from "headless-api-wrapper-types";

type CategoryPageProps = Readonly<{
  params: { locale: string; url_key: string };
}>;

const CategoryPage = async ({
  params: { locale, url_key },
}: CategoryPageProps) => {
  const breadcrumbCategories: CategoryAPI.BreadcrumbCategoryResponse =
    await fetchBreadcrumbCategories(url_key);

  const getBreadcrumbItems = (
    breadcrumbs: CategoryAPI.Breadcrumb[],
    locale: string
  ) => {
    return [
      { label: "Home", href: `/${locale}` },
      ...breadcrumbs.map(({ name, urlKey }) => ({
        label: name,
        href: `/${locale}/category/${urlKey}`,
      })),
    ];
  };

  return (
    <ProductListingLayout
      title={breadcrumbCategories.data?.categoryDetail?.name ?? ""}
      trendingCategories={[]}
      breadcrumbItems={getBreadcrumbItems(
        breadcrumbCategories.data?.breadcrumbs ?? [],
        locale
      )}
    />
  );
};

export default CategoryPage;
