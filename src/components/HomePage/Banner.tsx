import BannerSlider from "@/components/BannerSlider";
import RenderHtml from "@/components/RenderHtml";
import { WidgetAPI } from "headless-api-wrapper-types";
import { fetchStaticBlock } from "@/actions/widget";

const Banner = async () => {
  const bannerResponse: WidgetAPI.GetBannerInfoResult | null =
    await fetchStaticBlock("bannerSlider");

  const bannerDetails: WidgetAPI.Banner[] = bannerResponse?.banners || [];
  const staticDetails: string | null = bannerResponse?.staticDetails || null;
  return (
    <>
      {bannerDetails.length > 0 && (
        <section className="banner-slider">
          <div className="banner-container">
            <BannerSlider
              bannerDetails={bannerDetails}
              type="banner"
              sliderClassName="swiper banner-slider"
            />
          </div>
        </section>
      )}
      {staticDetails && <RenderHtml htmlContent={staticDetails} />}
    </>
  );
};

export default Banner;
