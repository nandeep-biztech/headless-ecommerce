import { getFeaturedCategories } from "@/actions/categories";
import FeaturedCategorySlider from "./FeaturedCategorySlider";

interface Props {
  localization: {
    categories: string;
  };
  locale: string;
}

const FeaturedCategories = async ({
  localization: { categories },
  locale,
}: Props) => {
  const categoryList = await getFeaturedCategories();

  if (categoryList.length === 0) return null;

  return (
    <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          {categories}
        </h2>
        <div className="product-slider relative">
          <FeaturedCategorySlider categories={categoryList} locale={locale} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
