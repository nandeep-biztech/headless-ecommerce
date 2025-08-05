import dynamic from "next/dynamic";
import BlogLayout from "@/components/Blog/BlogLayout";
import { identifyModule } from "@/cache/identifyModule";
import { ROUTES } from "@/constants/route";
import ContactUsPage from "@/components/CMSPage/ContactUsPage";
import { fetchProductDetail } from "@/actions/productDetails";
import { headers } from "next/headers";
import { getCurrentStoreURL } from "@/utils/store";
import { stripHtml } from "@/utils/helpers";
import NotFound from "../not-found";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList")
);

const ProductDetailPageLayout = dynamic(
  () => import("@/components/ProductDetail/ProductDetailPageLayout")
);

const CMSPage = dynamic(() => import("@/components/CMSPage/CMSPage"), {});

const BlogSkeleton = dynamic(() => import("@/components/BlogSkeleton"), {});

const Blog = dynamic(() => import("@/components/Blog"), {
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

export async function generateMetadata(props: {
  params: Promise<{ url_key: string }>;
}) {
  const params = await props.params;
  let moduleName = "";
  if (`/${params.url_key}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(params.url_key);
  }

  if (moduleName === "product") {
    const productData = await fetchProductDetail({ urlKey: params.url_key });
    const pathname = (await headers()).get("x-current-path") ?? "";
    const storeUrl = await getCurrentStoreURL();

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

const Page = async (props: { params: Promise<{ url_key: string }> }) => {
  const params = await props.params;
  let moduleName = "";
  if (`/${params.url_key}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(params.url_key);

    if (moduleName === "notFound") {
      return <NotFound />;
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
      return <ProductDetailPageLayout urlKey={params.url_key} />;
    case "page":
      return <CMSPage urlKey={params.url_key} />;
    case ROUTES.CONTACT_US:
      return <ContactUsPage />;
    default:
      return <NotFound />;
  }
};

export default Page;
