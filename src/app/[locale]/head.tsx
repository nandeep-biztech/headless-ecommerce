import { fetchBannerDetails } from "@/actions/widget";
import { fetchProductDetail } from "@/actions/productDetails";
import { identifyModule } from "@/cache/identifyModule";
import { extractFirstImageUrl } from "@/utils/helpers";
import { headers } from "next/headers";

/**
 * Emits a single preload link for LCP:
 * - On PDP: preload the first product image (LCP element).
 * - On other routes: preload the first banner image when present.
 */
export default async function Head() {
  const headerList = await headers();
  const path = headerList.get("x-current-path") ?? "";
  const segments = path.split("/").filter(Boolean);
  const urlKey = segments.length > 0 ? segments[segments.length - 1] : null;

  if (urlKey) {
    const moduleName = await identifyModule(urlKey);
    if (moduleName === "product") {
      const productData = await fetchProductDetail({ urlKey });
      const firstImage = productData?.mediaGalleryEntries?.find(
        (media) =>
          media.types?.includes("image") && !media.disabled && media.url
      );
      const firstImageUrl = firstImage?.url?.trim();
      if (firstImageUrl) {
        return <link rel="preload" as="image" href={firstImageUrl} />;
      }
      return null;
    }
  }

  // Non-PDP: only preload banner on homepage to reduce Head waterfall
  // Homepage = / or /{locale} (segments.length <= 1)
  if (segments.length > 1) return null;

  const { banners = [] } = await fetchBannerDetails();
  const userAgent = headerList.get("user-agent") ?? "";
  const isMobile = /Mobi|Android/i.test(userAgent);
  const html = banners?.[0]?.description ?? "";
  const firstImageUrl = extractFirstImageUrl(html, isMobile);
  if (!firstImageUrl) return null;

  return <link rel="preload" as="image" href={firstImageUrl} />;
}
