import { fetchBannerDetails } from "@/actions/widget";
import BannerSlider from "@/components/BannerSlider";
import RenderHtml from "@/components/RenderHtml";

const Banner = async () => {
  const { banners = [], staticDetails = "" } = await fetchBannerDetails();

  return (
    <>
      {banners.length > 0 && (
        <section className="banner-slider">
          <div className="banner-container">
            <BannerSlider
              bannerDetails={banners}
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
