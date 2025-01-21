import { fetchCategoryFaqs } from "@/actions/categories";
import { FaqAPI } from "headless-api-wrapper-types";
import { useContext, useEffect, useState } from "react";
import FrequentlyAskedQuestionsSkeleton from "../FrequentlyAskedQuestionsSkeleton";
import { FrequentlyAskedQuestions } from "headless-ui-components";
import { LocalizationContext } from "@/contexts/LocalizationContext";

const CategoryFAQ = ({ categoryId }: { categoryId: number }) => {
  const { localization } = useContext(LocalizationContext);
  const [{ faqs, isLoading }, setState] = useState<{
    faqs: FaqAPI.FaqItem[];
    isLoading: boolean;
  }>({ faqs: [], isLoading: true });

  useEffect(() => {
    let mounted = true;

    const fetchFaqs = async () => {
      try {
        const { data } = await fetchCategoryFaqs({ categoryId });
        if (mounted) {
          setState({ faqs: data?.faq ?? [], isLoading: false });
        }
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
        if (mounted) {
          setState((prev) => ({ ...prev, isLoading: false }));
        }
      }
    };

    fetchFaqs();
    return () => {
      mounted = false;
    };
  }, [categoryId]);

  if (isLoading) return <FrequentlyAskedQuestionsSkeleton />;

  return (
    <div className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium pb-5 md:pb-8 xl:pb-[50px]">
          {localization.general.frequentlyAskedQuestions}
        </h2>
        <FrequentlyAskedQuestions faqs={faqs} />
      </div>
    </div>
  );
};

export default CategoryFAQ;
