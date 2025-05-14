import { LocalizationContext } from "@/contexts/LocalizationContext";
import Image from "next/image";
import { useContext } from "react";

const ProductListNotFound = () => {
  const { localization } = useContext(LocalizationContext);

  return (
    <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14 flex-1">
      <Image
        className="w-[300px] h-[300px]"
        src="/images/empty-product.svg"
        title={localization.messages.search.searchNoResults}
        alt={localization.messages.search.searchNoResults}
        width={300}
        height={300}
        priority={false}
        loading="lazy"
      />
      <p className="pt-6 mt-6 text-xl font-semibold">
        {localization.general.comingSoon}
      </p>
      <p className="text-lightgray mt-1">
        {localization.messages.search.searchNoResults}
      </p>
    </div>
  );
};

export default ProductListNotFound;
