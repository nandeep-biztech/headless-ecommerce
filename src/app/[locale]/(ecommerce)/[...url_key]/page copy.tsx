import dynamic from "next/dynamic";
import { identifyModule } from "@/cache/identifyModule";
import { ROUTES } from "@/constants/route";
import { fetchProductDetail } from "@/actions/productDetails";
import { fetchSettings } from "@/actions/settings";
import { headers } from "next/headers";
import { getCurrentStoreURL } from "@/utils/store";
import { stripHtml } from "@/utils/helpers";
import NotFound from "../not-found";
import { artistMarketPlaceSettingConfig, blogConfig } from "@/utils/validation";

// Dynamic imports for all components - only loaded when needed
const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList")
);

const CMSPage = dynamic(() => import("@/components/CMSPage/CMSPage"), {});

const ContactUsPage = dynamic(() => import("@/components/CMSPage/ContactUsPage"), {});

const BlogLayout = dynamic(() => import("@/components/Blog/BlogLayout"), {});

const Blog = dynamic(() => import("@/components/Blog"), {});

const BrandDetailPage = dynamic(
  () => import("@/headless-artist-marketplace/components/BrandDetailPage")
);

const AllArtworksContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/AllArtworksContainerWrapper")
);

const ArtworkDetailContainerWrapper = dynamic(
  () => import("@/headless-artist-marketplace/components/ArtworkDetailContainerWrapper")
);

const ProductDetailPageServer = dynamic(
  () => import("@/components/ProductDetail/ProductDetailPageServer")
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
        images: productData?.mediaGalleryEntries.find(
          (media) => media.types?.includes("image") && !media.disabled
        )?.url,
        url: `${storeUrl}${pathname}`,
        type: "website",
      },
    };
  }
}

const Page = async (props: {
  params: Promise<{ url_key: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const urlKey = params.url_key[params.url_key.length - 1]; // Get the last segment
  const categoryId = typeof searchParams.category_id === 'string' ? searchParams.category_id : undefined;
  let moduleName = "";

  // Check if this is a blog URL by checking if the blog URL is part of the path
  const fullPath = `/${params.url_key.join("/")}`;
  const settings = await fetchSettings();
  const blogSettings = settings.data?.blog ?? blogConfig;
  const artistMarketPlaceSettings =
    settings.data?.artistMarketplace ?? artistMarketPlaceSettingConfig;

  // Helper function to check if URL is a blog URL
  const isBlogUrl = (path: string, blogUrl: string) => {
    return path.startsWith(`/${blogUrl}`) || path.includes(`/${blogUrl}/`);
  };

  const isAllArtworksUrl = (path: string) => {
    return path.startsWith(`${artistMarketPlaceSettings.allArtworksUrl}`);
  };

  const isArtworkDetailUrl = (path: string) => {
    const brandPrefix = artistMarketPlaceSettings.brandPrefix;
    // Check if path contains both brandPrefix and artwork keyword
    return path.includes(`/${brandPrefix}/`) && path.includes("/artwork/");
  };

  // Helper function to extract brand and artwork URLs from path
  const extractBrandAndArtworkUrls = (pathSegments: string[]) => {
    const artworkIndex = pathSegments.findIndex((segment) => segment === "artwork");

    if (artworkIndex === -1 || artworkIndex === 0) {
      return { brandUrlKey: "", artworkUrlKey: "" };
    }

    // Brand URL key is the segment before "artwork"
    const brandUrlKey = pathSegments[artworkIndex - 1] || "";

    // Artwork URL key is the segment after "artwork"
    const artworkUrlKey = pathSegments[artworkIndex + 1] || "";

    return { brandUrlKey, artworkUrlKey };
  };

  // Check for artwork detail page first (more specific pattern)
  if (isArtworkDetailUrl(fullPath)) {
    const { brandUrlKey, artworkUrlKey } = extractBrandAndArtworkUrls(params.url_key);
    if (brandUrlKey && artworkUrlKey) {
      return <ArtworkDetailContainerWrapper urlKey={brandUrlKey} artworkUrlKey={artworkUrlKey} />;
    }
  }

  const isBrandUrl = (path: string) => {
    return path.includes(`/${artistMarketPlaceSettings.brandPrefix}/`);
  };

  if (isBrandUrl(fullPath)) {
    return <BrandDetailPage urlKey={urlKey} />;
  }

  if (isAllArtworksUrl(fullPath)) {
    return <AllArtworksContainerWrapper />;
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
      return <ProductDetailPageServer urlKey={urlKey} categoryId={categoryId} />;
    case "page":
      return <CMSPage urlKey={urlKey} />;
    case ROUTES.CONTACT_US:
      return <ContactUsPage />;
    default:
      return <NotFound />;
  }
};

export default Page;