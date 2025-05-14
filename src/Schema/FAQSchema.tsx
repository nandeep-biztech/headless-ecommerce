import { FAQPage, Question, WithContext } from "schema-dts";
import { useEffect, useMemo } from "react";
import { createJsonLdScript } from "./helper";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSchemaProps {
  faqs: FAQItem[];
}

const FAQSchema: React.FC<FAQSchemaProps> = ({ faqs }) => {
  const jsonLd = useMemo(
    (): WithContext<FAQPage> => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })) as Question[],
    }),
    [faqs]
  );

  useEffect(() => {
    if (!faqs.length) return;

    return createJsonLdScript("faq-schema", jsonLd);
  }, [jsonLd, faqs]);

  return null;
};

export default FAQSchema;
