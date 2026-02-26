import { Suspense } from "react";
import { fetchProductDetail } from "@/actions/productDetails";
import { getLocaleDictionary } from "@/modules/translation/utils/dictionaries";
import { getCurrentStoreURL } from "@/utils/store";
import NotFound from "@/app/[locale]/(ecommerce)/not-found";
import ProductDetailPageClient from "./ProductDetailPageClient";
import AsyncProductBreadcrumbs from "./AsyncProductBreadcrumbs";

interface ProductDetailPageServerProps {
  urlKey: string;
  categoryId?: string;
}

const ProductDetailPageServer = async ({
  urlKey,
  categoryId,
}: ProductDetailPageServerProps) => {
  const [productDetails, localization, storeURL] = await Promise.all([
    fetchProductDetail({ urlKey }),
    getLocaleDictionary(),
    getCurrentStoreURL(),
  ]);

  if (!productDetails) {
    return <NotFound />;
  }

  const { general } = localization;

  return (
    <>
      <Suspense
        fallback={
          <div className="border-t border-b bg-lightbg h-10 animate-pulse" />
        }
      >
        <AsyncProductBreadcrumbs
          sku={productDetails.sku}
          categoryId={categoryId}
          productName={productDetails.name ?? urlKey}
          urlKey={urlKey}
          storeURL={storeURL}
          homeLabel={general.home}
        />
      </Suspense>
      <ProductDetailPageClient baseProduct={productDetails} />
    </>
  );
};

export default ProductDetailPageServer;

