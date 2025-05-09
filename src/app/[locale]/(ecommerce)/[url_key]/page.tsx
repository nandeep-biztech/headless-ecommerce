import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import BlogLayout from "@/components/Blog/BlogLayout";
import { identifyModule } from "@/utils/identifyModule";
import { ROUTES } from "@/constants/route";
import ContactUsPage from "@/components/CMSPage/ContactUsPage";
import { fetchProductDetail } from "@/actions/productDetails";
import { headers } from "next/headers";
import { getCurrentStoreURL } from "@/utils/store";
import { stripHtml } from "@/utils/helpers";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList"),
  { ssr: false }
);

const ProductDetailPage = dynamic(
  () => import("@/components/ProductDetailSection/ProductDetailPage"),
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

export async function generateMetadata({
  params,
}: {
  params: { url_key: string };
}) {
  let moduleName = "";
  if (`/${params.url_key}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(params.url_key);
  }

  if (moduleName === "product") {
    const productData = await fetchProductDetail({ urlKey: params.url_key });
    const pathname = headers().get("x-current-path") ?? "";
    const storeUrl = getCurrentStoreURL();

    return {
      title:
        productData?.customAttributes?.metaTitle ?? productData?.name ?? "",
      description:
        productData?.customAttributes?.metaDescription ??
        productData?.name ??
        "",
      keywords:
        productData?.customAttributes?.metaKeyword ?? productData?.name ?? "",
      openGraph: {
        title: productData?.name ?? "",
        description:
          stripHtml(productData?.customAttributes?.shortDescription) ??
          productData?.name ??
          "",
        images: productData?.mediaGalleryEntries.find((media) =>
          media.types?.includes("image")
        )?.url,
        url: `${storeUrl}${pathname}`,
        type: "website",
      },
    };
  }
}

const Page = async ({ params }: { params: { url_key: string } }) => {
  let moduleName = "";
  if (`/${params.url_key}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(params.url_key);

    if (moduleName === "notFound") {
      return notFound();
    }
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
      return <ProductDetailPage productSku={params.url_key} />;
    case "page":
      return <CMSPage urlKey={params.url_key} />;
    case ROUTES.CONTACT_US:
      return <ContactUsPage />;
    default:
      return notFound();
  }
};

export default Page;
