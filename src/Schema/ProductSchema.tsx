import { Product, AggregateRating, WithContext, Offer } from "schema-dts";
import { ProductAPI } from "headless-api-wrapper-types";
import Cookies from "js-cookie";
import { generateRoute } from "@/utils/helpers";
import { ROUTES } from "@/constants/route";
import { useEffect, useMemo } from "react";

interface ProductSchemaProps {
  productDetails: ProductAPI.ProductDetailsResult | null;
}

const ProductSchema: React.FC<ProductSchemaProps> = ({ productDetails }) => {
  const jsonLd = useMemo(
    (): WithContext<Product> => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: productDetails?.name || "",
      image:
        productDetails?.mediaGalleryEntries
          ?.map((entry) => entry.url)
          .filter((url): url is string => !!url) || [],
      description: productDetails?.customAttributes?.shortDescription ?? "",
      sku: productDetails?.sku || "",
      offers: {
        "@type": "Offer",
        price: productDetails?.finalPrice ?? 0,
        priceCurrency: Cookies.get("CURRENT_CURRENCY") ?? "USD",
        availability: productDetails?.stock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        url: generateRoute(ROUTES.CATEGORY_PRODUCT_CMS_PAGE, {
          urlKey: productDetails?.customAttributes?.urlKey ?? "",
        }),
      } as Offer,
      aggregateRating: productDetails?.reviewCount
        ? ({
            "@type": "AggregateRating",
            ratingValue: productDetails?.rating ?? 0,
            reviewCount: productDetails?.reviewCount ?? 0,
          } as AggregateRating)
        : undefined,
    }),
    [productDetails]
  );

  useEffect(() => {
    if (!productDetails) return;

    const scriptId = "product-schema";
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(jsonLd);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [jsonLd, productDetails]);

  return null;
};

export default ProductSchema;
