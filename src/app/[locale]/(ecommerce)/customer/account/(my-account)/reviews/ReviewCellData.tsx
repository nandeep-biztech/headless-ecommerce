import { Dictionary } from "@/app/dictionaries/types";
import { ReviewAPI } from "headless-api-wrapper-types";
import { Rating } from "headless-ui-components/Utilities";
import Image from "next/image";
import React from "react";

interface Props {
  column: string;
  rowData: ReviewAPI.Review;
  localization: Dictionary;
}

const ReviewCellData = ({ column, rowData, localization }: Props) => {
  if (column === "product") {
    return ProductColumn(rowData);
  } else if (column === "reviews") {
    return ReviewColumn(rowData, localization);
  } else if (column === "status") {
    return StatusColumn(rowData, localization);
  } else {
    return <div>No Data</div>;
  }
};

const ProductColumn = (rowData: ReviewAPI.Review) => {
  return (
    <>
      <div className="min-w-20 max-w-20 lg:min-w-[120px] lg:max-w-[120px] p-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
        <div className="h-14 lg:h-24">
          <Image
            className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
            src={rowData?.product?.thumbnail}
            title={rowData?.product?.title}
            alt={rowData?.product?.title}
            width="100"
            height="100"
          />
        </div>
      </div>
      <p className="text-base ms-2.5">{rowData?.product?.title}</p>
    </>
  );
};

const ReviewColumn = (rowData: ReviewAPI.Review, localization: Dictionary) => {
  const ratingConfig = {
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-1",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-1",
    fractions: 1,
    readonly: true,
  };
  return (
    <div>
      <div className="flex gap-x-2.5 items-center flex-wrap">
        <p className="*:!flex">
          <Rating {...ratingConfig} initialRating={rowData.rating} />
        </p>
        <p className="flex items-center gap-x-1 *:italic *:text-base *:text-nowrap w-full lg:w-auto">
          <span className="text-lightgray">
            {localization.customer.reviews.postedOn}
          </span>
          <span>{new Date(rowData?.createdAt).toLocaleDateString()}</span>
        </p>
      </div>
      <p className="text-base mt-2.5">{rowData?.detail}</p>
    </div>
  );
};

const StatusColumn = (rowData: ReviewAPI.Review, localization: Dictionary) => {
  const statusMap = {
    "1": {
      text: localization.customer.reviews.approvedStatus,
      className:
        "bg-green-600 text-sm font-semibold rounded-full text-white w-fit px-3 py-1",
    },
    "2": {
      text: localization.customer.reviews.pendingStatus,
      className:
        "bg-yellow-400 text-sm font-semibold rounded-full text-white w-fit px-3 py-1",
    },
    "3": {
      text: localization.customer.reviews.notApprovedStatus,
      className:
        "bg-error text-sm font-semibold rounded-full text-white w-fit px-3 py-1",
    },
  };

  const status = statusMap[rowData.statusId as keyof typeof statusMap] || {
    text: "",
    className: "",
  };

  return <p className={status.className}>{status.text}</p>;
};

export default ReviewCellData;
