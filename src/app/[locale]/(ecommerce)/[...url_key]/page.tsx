import dynamic from "next/dynamic";
import BlogLayout from "@/components/Blog/BlogLayout";
import { identifyModule } from "@/cache/identifyModule";
import { ROUTES } from "@/constants/route";
import ContactUsPage from "@/components/CMSPage/ContactUsPage";
import { fetchProductDetail } from "@/actions/productDetails";
import { getBlogSettings } from "@/actions/settings";
import { headers } from "next/headers";
import { getCurrentStoreURL } from "@/utils/store";
import { stripHtml } from "@/utils/helpers";
import NotFound from "../not-found";
import Blog from "@/components/Blog";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList")
);

const ProductDetailPage = dynamic(
  () => import("@/components/ProductDetail/ProductDetailPage")
);

const CMSPage = dynamic(() => import("@/components/CMSPage/CMSPage"), {});

const BrandDetailPage = dynamic(
  () => import("@/components/Brand/BrandDetailPage")
);

export async function generateMetadata(props: {
  params: Promise<{ url_key: string[] }>;
}) {
  const params = await props.params;
  const urlKey = params.url_key[params.url_key.length - 1]; // Get the last segment
  let moduleName = "";

  if (`/${urlKey}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(urlKey);
  }

  if (moduleName === "product") {
    const productData = await fetchProductDetail({ urlKey: urlKey });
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

const Page = async (props: { params: Promise<{ url_key: string[] }> }) => {
  const params = await props.params;
  const urlKey = params.url_key[params.url_key.length - 1]; // Get the last segment
  let moduleName = "";

  // Check if this is a blog URL by checking if the blog URL is part of the path
  const fullPath = `/${params.url_key.join("/")}`;
  const blogSettings = await getBlogSettings();

  // Helper function to check if URL is a blog URL
  const isBlogUrl = (path: string, blogUrl: string) => {
    return path.startsWith(`/${blogUrl}`) || path.includes(`/${blogUrl}/`);
  };

  const isBrandUrl = (path: string) => {
    return path.startsWith(`/brand`) || path.includes(`/brands/`);
  };

  if (isBrandUrl(fullPath)) {
    return <BrandDetailPage urlKey={urlKey} />;
  }

  if (blogSettings?.blogUrl && isBlogUrl(fullPath, blogSettings.blogUrl)) {
    // Handle blog URLs with multiple segments
    if (params.url_key.length > 1) {
      const [filterKey, filterValue] = params.url_key.slice(-2);
      return <BlogLayout filterKey={filterKey} filterValue={filterValue} />;
    } else {
      // Single blog URL
      return <BlogLayout filterKey={urlKey} />;
    }
  }

  if (`/${urlKey}` == ROUTES.CONTACT_US) {
    moduleName = ROUTES.CONTACT_US;
  } else {
    moduleName = await identifyModule(urlKey);

    if (moduleName === "notFound") {
      return <NotFound />;
    }
  }

  switch (moduleName) {
    case "category":
      return (
        <>
          <CategoryProductList urlKey={urlKey} />
          <Blog containerClass="container-small" />
        </>
      );
    case "product":
      return <ProductDetailPage urlKey={urlKey} />;
    case "page":
      return <CMSPage urlKey={urlKey} />;
    case ROUTES.CONTACT_US:
      return <ContactUsPage />;
    default:
      return <NotFound />;
  }
};

export default Page;
