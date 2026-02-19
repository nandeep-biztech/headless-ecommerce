import { fetchProductDetail, fetchProductBreadcrumbDetail } from "@/actions/productDetails";
import { getLocaleDictionary } from "@/modules/translation/utils/dictionaries";
import { getCurrentStoreURL } from "@/utils/store";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import { BreadcrumbItem } from "@/types/productList.types";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";
import ProductDetailPageClient from "./ProductDetailPageClient";

interface ProductDetailPageServerProps {
  urlKey: string;
  categoryId?: string;
}

const ProductDetailPageServer = async ({
  urlKey,
  categoryId,
}: ProductDetailPageServerProps) => {
  // Fetch all data in parallel on the server
  const [productDetails, localization, storeURL] = await Promise.all([
    fetchProductDetail({ urlKey }),
    getLocaleDictionary(),
    getCurrentStoreURL(),
  ]);

  if (!productDetails) {
    return <NotFound />;
  }

  // Fetch breadcrumbs after we have the product SKU
  const breadcrumbsData = await fetchProductBreadcrumbDetail({
    ...(categoryId && { categoryId: Number(categoryId) }),
    sku: productDetails.sku,
  });

  // Build breadcrumb items on the server
  const { general } = localization;
  const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbsData?.data?.length
    ? breadcrumbsData.data.map(({ name }) => ({
      label: name,
    }))
    : [{ label: productDetails.name ?? urlKey }];

  const allBreadcrumbs = [{ label: general.home }, ...productBreadcrumbItems];
  const breadcrumbs = buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);

  return (
    <ProductDetailPageClient
      baseProduct={productDetails}
      breadcrumbs={breadcrumbs}
      urlKey={urlKey}
    />
  );
};

export default ProductDetailPageServer;

