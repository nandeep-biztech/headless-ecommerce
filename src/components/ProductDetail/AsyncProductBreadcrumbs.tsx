import { fetchProductBreadcrumbDetail } from "@/actions/productDetails";
import { buildHierarchicalBreadcrumbUrls } from "@/utils/breadcrumbUtils";
import { BreadcrumbItem } from "@/types/productList.types";
import ProductBreadcrumbClient from "./ProductBreadcrumbClient";

interface AsyncProductBreadcrumbsProps {
  sku: string;
  categoryId?: string;
  productName: string;
  urlKey: string;
  storeURL: string;
  homeLabel: string;
}

const AsyncProductBreadcrumbs = async ({
  sku,
  categoryId,
  productName,
  urlKey,
  storeURL,
  homeLabel,
}: AsyncProductBreadcrumbsProps) => {
  const breadcrumbsData = await fetchProductBreadcrumbDetail({
    ...(categoryId && { categoryId: Number(categoryId) }),
    sku,
  });

  const productBreadcrumbItems: BreadcrumbItem[] = breadcrumbsData?.data?.length
    ? breadcrumbsData.data.map(({ name }: { name: string }) => ({
        label: name,
      }))
    : [{ label: productName ?? urlKey }];

  const allBreadcrumbs = [{ label: homeLabel }, ...productBreadcrumbItems];
  const breadcrumbs = buildHierarchicalBreadcrumbUrls(allBreadcrumbs, storeURL);

  return (
    <ProductBreadcrumbClient breadcrumbs={breadcrumbs} urlKey={urlKey} />
  );
};

export default AsyncProductBreadcrumbs;
