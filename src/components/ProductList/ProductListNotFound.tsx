import { Dictionary } from "@/app/dictionaries/types";
import Image from "next/image";

const ProductListNotFound = ({ lDic }: { lDic: Dictionary }) => {
  return (
    <div className="flex flex-col items-center mt-6 pt-6 mb-6 xl:mb-10 2xl:mb-14">
      <Image
        className="w-[300px] h-[300px]"
        src="/images/empty-product.svg"
        title="Rectangle Flags"
        alt="Rectangle Flags"
        width={300}
        height={300}
      />
      <p className="pt-6 mt-6 text-xl font-semibold">
        {lDic.general.comingSoon}
      </p>
      <p className="text-lightgray mt-1">
        {lDic.messages.search.searchNoResults}
      </p>
    </div>
  );
};

export default ProductListNotFound;
