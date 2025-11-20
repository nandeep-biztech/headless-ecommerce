import dynamic from "next/dynamic";
import { getBrandDetail } from "@/headless-artist-marketplace/actions/brand";
import {
  BrandBannerSkeleton,
  BrandProfileHeaderSkeleton,
} from "@/components/Brand";

const BrandDetailPage = dynamic(
  () => import("@/components/Brand/BrandDetailPage"),
  {
    loading: () => (
      <section className="branded-product mb-[40px] xl:mb-[54px] 2xl:mb-[70px]">
        <BrandBannerSkeleton />
        <BrandProfileHeaderSkeleton />
      </section>
    ),
  }
);

const Page = async ({ params }: { params: Promise<{ url_key: string }> }) => {
  const urlKey = (await params).url_key;

  const brandDetail = await getBrandDetail({ urlKey: urlKey });

  return <BrandDetailPage brandDetail={brandDetail.data} />;
};

export default Page;
