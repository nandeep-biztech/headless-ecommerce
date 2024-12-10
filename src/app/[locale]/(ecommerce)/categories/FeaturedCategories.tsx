import { DEFAULT_IMAGE_PATH } from "@/constants";
import client from "@/lib/apiClient";
import { ApiResponse, ProductAPI } from "headless-api-wrapper-types";
import FeaturedCategorySlider from "./FeaturedCategorySlider";
import createApiClientInstance from "@/lib/apiClient";

interface Props {
	localization: {
		categories: string;
	};
}

type FetchCategoriesResponse = ApiResponse<{
	explore_categories: ProductAPI.ExploreCategoryResponse[];
}>;

const fetchCategories = async () => {
	const client = await createApiClientInstance();
	const response: FetchCategoriesResponse = await client
		.request("getCategories")
		.execute();

	return (
		response.data?.explore_categories?.map((category) => ({
			...category,
			custom_attributes: {
				...category.custom_attributes,
				image: category.custom_attributes?.image || DEFAULT_IMAGE_PATH,
			},
		})) || []
	);
};

const FeaturedCategories = async ({ localization: { categories } }: Props) => {
	const categoryList = await fetchCategories();

	if (categoryList.length === 0) return null;

	return (
		<>
			<section className="categories-slider-wrapper pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
				<div className="container container-small">
					<h2 className="text-2xl lg:text-3xl 2xl:text-4xl 4xl:text-5xl 4xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
						{categories}
					</h2>
					<div className="product-slider relative">
						<FeaturedCategorySlider categories={categoryList} />
					</div>
				</div>
			</section>
		</>
	);
};

export default FeaturedCategories;
