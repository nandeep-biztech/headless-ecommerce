import { FaqAPI } from "headless-api-wrapper-types";
import { useContext, useEffect, useState, useCallback } from "react";
import FrequentlyAskedQuestionsSkeleton from "../FrequentlyAskedQuestionsSkeleton";
import { FrequentlyAskedQuestions } from "headless-ui-components/Utilities";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { API_ROUTES } from "@/constants/apiRoutes";
import { fetchClient } from "@/lib/fetchClient";
import { FAQSchema } from "headless-analytics-scripts";
const CategoryFAQ = ({ categoryId }: { categoryId: number }) => {
  const { localization } = useContext(LocalizationContext);
  const [{ faqs, isLoading }, setState] = useState<{
    faqs: FaqAPI.FaqItem[];
    isLoading: boolean;
  }>({ faqs: [], isLoading: true });

  const fetchFaqs = useCallback(async () => {
    if (!categoryId) {
      setState((prev) => ({ ...prev, isLoading: false }));
      return;
    }

    try {
      const { data }: FaqAPI.CategoryFaqResponse = await fetchClient
        .endpoint(API_ROUTES.GET_CATEGORY_FAQ)
        .get({ categoryId });

      setState({ faqs: data?.faq ?? [], isLoading: false });
    } catch (error) {
      console.error("Failed to fetch FAQs:", error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
      }));
    }
  }, [categoryId]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  if (isLoading) return <FrequentlyAskedQuestionsSkeleton />;

  if (!faqs.length) return null;

  return (
    <>
      {/* FAQ Schema */}
      <FAQSchema faqs={faqs} />
      <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
        <div className="container container-small">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-5 md:pb-8 xl:pb-[50px]">
            {localization.general.frequentlyAskedQuestions}
          </h2>
          <FrequentlyAskedQuestions faqs={faqs} />
        </div>
      </div>
    </>
  );
};

export default CategoryFAQ;
