import { fetchProducts } from "@/actions/productList";
import ProductListingLayout from "@/components/ProductListing/ProductListingLayout";

type SearchPageProps = Readonly<{
  params: { locale: string };
  searchParams: { searchText?: string; page?: string };
}>;

const CatalogSearchPage = async ({
  params: { locale },
  searchParams: { searchText = "", page = "1" },
}: SearchPageProps) => {
  const title = searchText
    ? `Search Results for "${searchText}"`
    : "Search Results";

  const pageNumber = Number(page) || 1;
  const itemsPerPage = 9;
  const products = await fetchProducts(pageNumber, itemsPerPage, searchText);

  return (
    <ProductListingLayout
      title={title}
      trendingCategories={[]}
      breadcrumbItems={[
        { label: "Home", href: `/${locale}` },
        { label: title, href: "" },
      ]}
      products={products.data?.products || []}
    />
  );
};

export default CatalogSearchPage;
