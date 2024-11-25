import { ApiResponse, ProductAPI } from "headless-api-wrapper-types";
import FeaturedCategorySlider from "./FeaturedCategorySlider";

interface Props {
  localization: {
    categoreis: string;
  };
}

type FetchCategoriesResponse = ApiResponse<{
  explore_categories: ProductAPI.ExploreCategoryResponse[];
}>;

const fetchCategories = async () => {
  const res = await fetch(`http://tenant1.headless.com:3000/api/categories`);
  const categories: FetchCategoriesResponse = await res.json();
  return categories.data?.explore_categories;
};

const FeaturedCategories = async ({ localization }: Props) => {
  const categories = await fetchCategories();

  return (
    <div>
      <section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
            {localization.categoreis}
          </h2>
          <div className="product-slider relative">
            {categories && <FeaturedCategorySlider categories={categories} />}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturedCategories;
