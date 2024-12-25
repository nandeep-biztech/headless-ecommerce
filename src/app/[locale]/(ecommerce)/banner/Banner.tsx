import { fetchStaticBlock } from "@/actions/widget";
import BannerSlider from "@/components/BannerSlider";

import RenderHtml from "@/components/RenderHtml";

const Banner = async () => {
  const bannerResponse = await fetchStaticBlock(
    "bannerSlider"
  );
  if (!bannerResponse) return null;
  const bannerDetails = bannerResponse.banners;
  const staticDetails = bannerResponse.staticDetails;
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
