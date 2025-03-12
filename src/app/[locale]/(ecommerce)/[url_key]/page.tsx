import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { SettingsAPI } from "headless-api-wrapper-types";
import { createClient } from "redis";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import { getBlogSettings } from "@/actions/settings";
import BlogLayout from "@/components/Blog/BlogLayout";

const CategoryProductList = dynamic(
  () => import("@/components/ProductList/CategoryProductList"),
  { ssr: false }
);

const ProductDetailPage = dynamic(
  () => import("@/components/ProductDetail/ProductDetailPage"),
  { ssr: false }
);

const CMSPage = dynamic(
  () => import("@/components/CMSPage/CMSPage"),
  { ssr: false }
);

const BlogSkeleton = dynamic(() => import("@/components/BlogSkeleton"), {
  ssr: false,
});

const Blog = dynamic(() => import("@/components/Blog"), {
  ssr: false,
  loading: () => <BlogSkeleton containerClass="container-small" />,
});

// Initialize Redis Client (Singleton)
const redisClient = createClient({ url: process.env.REDIS_URL });

if (!redisClient.isOpen) {
  redisClient
    .connect()
    .catch((err) => console.error("Redis connection error:", err.message));
}

const getModuleData = async (url_key: string): Promise<string> => {
  try {
    const cacheKey = `url_key:${url_key}`;
    const cachedModule = await redisClient.get(cacheKey);

    if (cachedModule) return cachedModule;

    const response: SettingsAPI.IdentifyModuleResponse = await fetchClient
      .endpoint(`${process.env.BASE_URL}${API_ROUTES.IDENTIFY_MODULE}`)
      .get({ urlKey: url_key });

    const moduleName = response.data?.moduleName ?? "notFound";

    if (moduleName !== "notFound") {
      const expiry = Number(process.env.URL_KEYS_EXPIRY) || CACHE_EXPIRATION_TIME; // Default to 1 day
      await redisClient.set(cacheKey, moduleName, { EX: expiry });
    }

    return moduleName;
  } catch (error) {
    console.error("Failed to identify module:", (error as Error).message);
    return "notFound";
  }
};

const Page = async ({ params }: { params: { url_key: string } }) => {
  const moduleName = await getModuleData(params.url_key);
  const blogSettings = await getBlogSettings();
  console.log(moduleName, "moduleName GD");

  if (blogSettings.blogUrl === params.url_key) {
    return (
      <BlogLayout filterKey={params.url_key} blogSettings={blogSettings} />
    );
  }

  if (moduleName === "notFound") {
    return notFound();
  }

  switch (moduleName) {
    case "category":
      return (
        <>
          <CategoryProductList urlKey={params.url_key} />
          <Blog containerClass="container-small" />
        </>
      );
    case "product":
      return <ProductDetailPage params={params} />;
    case "page":
      return <CMSPage urlKey={params.url_key} />;
    default:
      return notFound();
  }
};

export default Page;
