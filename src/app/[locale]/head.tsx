import { fetchBannerDetails } from "@/actions/widget";
import { extractFirstImageUrl } from "@/utils/helpers";
import { headers } from "next/headers";

export default async function Head() {
  const { banners = [] } = await fetchBannerDetails();
  const headerList = await headers();
  const userAgent = headerList.get("user-agent") ?? "";
  const isMobile = /Mobi|Android/i.test(userAgent);
  const html = banners?.[0]?.description ?? "";

  const firstImageUrl = extractFirstImageUrl(html, isMobile);
  if (!firstImageUrl) return null;

  return <link rel="preload" as="image" href={firstImageUrl} />;
}
