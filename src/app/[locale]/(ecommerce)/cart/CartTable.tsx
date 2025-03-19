import { DEFAULT_IMAGE_PATH } from "@/constants";
import { useLocalization } from "@/contexts/LocalizationContext";
import { CartAPI } from "headless-api-wrapper-types";

import Image from "next/image";
import React from "react";

interface Props {
  cartDetails: CartAPI.CartItemResult;
}

const CartTable = ({ cartDetails }: Props) => {
  const { localization } = useLocalization();
  return (
    <table className="table-auto w-full">
      <thead className="max-[1023px]:hidden">
        <tr>
          <th className="w-3/5 border-b-[3px] py-2 leading-7">
            <h2 className="uppercase font-bold text-left">
              {localization.cart.item}
            </h2>
          </th>
          <th className="border-b-[3px] py-2 leading-7">
            <h2 className="uppercase font-bold text-left">
              {localization.cart.price}
            </h2>
          </th>
          <th className="border-b-[3px] py-2 leading-7">
            <h2 className="uppercase font-bold text-left">
              {localization.cart.quantity}
            </h2>
          </th>
          <th className="border-b-[3px] py-2 leading-7">
            <h2 className="uppercase font-bold text-left">
              {localization.cart.subtotal}
            </h2>
          </th>
        </tr>
      </thead>
      <tbody className="max-[1023px]:flex max-[1023px]:flex-wrap ">
        {cartDetails.items.map((item) => (
          <tr
            key={item.itemId}
            className="w-full md:w-1/2 lg:w-auto max-[1023px]:flex max-[1023px]:flex-col relative max-[1023px]:pb-14 max-[1023px]:mb-7 border-b max-[767px]:last:mb-0"
          >
            <td className="lg:w-3/5 lg:py-7 lg:border-b">
              <div className="flex flex-wrap lg:items-start">
                <div className="w-full lg:w-[120px] p-3 md:mr-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                  <div className="h-44 lg:h-24">
                    <Image
                      className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                      src={
                        item.image && item.image !== ""
                          ? item.image
                          : DEFAULT_IMAGE_PATH
                      }
                      title={item.name}
                      alt={item.name}
                      width="100"
                      height="100"
                    />
                  </div>
                </div>
                <div className="lg:flex-1 flex flex-col justify-between h-full mt-4 lg:mt-0">
                  <div>
                    <a
                      href="/"
                      className="title line-clamp-1 text-lg xl:text-xl mb-1 w-fit"
                      title="Rectangle"
                    >
                      {item.name}
                    </a>
                    <div className="flex flex-wrap gap-1 mb-1.5">
                      {item.attributes?.map((attribute, index: number) => (
                        <p
                          key={index}
                          className="text-sm border rounded-md bg-lightbg leading-6 px-2"
                        >
                          {attribute.value}
                        </p>
                      ))}
                    </div>
                    <div className="flex flex-wrap mb-1.5 *:border-r *:mr-1 *:pe-1 gap-y-1">
                      {item.options.map((option, index: number) => (
                        <p
                          key={index}
                          className="text-sm leading-4 last:border-r-0"
                        >
                          <span className="font-semibold me-0.5">
                            {option.title}:
                          </span>
                          {option.value}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-5 absolute bottom-6 lg:relative lg:bottom-auto">
                    <button
                      title="Edit"
                      className="*:text-primary flex items-center gap-x-1.5 group"
                    >
                      <i className="fa-solid fa-pencil text-sm mt-px"></i>
                      <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                        Edit
                      </span>
                    </button>
                    <button
                      title="Delete"
                      className="*:text-primary flex items-center gap-x-1.5 group"
                    >
                      <i className="fa-solid fa-trash-can text-sm mt-px"></i>
                      <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                        Delete
                      </span>
                    </button>
                    <button
                      title="Move to Wishist"
                      className="*:text-primary flex items-center gap-x-1.5 group"
                    >
                      <i className="fa-regular fa-heart text-sm mt-px"></i>
                      <span className="underline underline-offset-2 font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                        Move to Wishlist
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </td>
            <td className="lg:py-7 lg:border-b">
              <p className="text-lightgray lg:text-lg font-medium">
                <span className="text-lightgray lg:hidden">Price:</span>
                {item.priceInclTax}
              </p>
            </td>
            <td className="lg:py-7 lg:border-b">
              <div className="my-1.5 lg:my-0">
                <div className="inline-flex relative ms-5 me-5">
                  <button
                    title="Minus Quantity"
                    className="absolute -left-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                  >
                    <i className="fa-solid fa-minus text-primary"></i>
                  </button>
                  <input
                    type="text"
                    placeholder="1"
                    className="text-center text-slate-900 w-20 h-10 bg-transparent border-y border-black outline-none px-6 rounded-none"
                  />
                  <button
                    title="Plus Quantity"
                    className="absolute -right-5 w-10 h-10 border border-black rounded-full flex items-center justify-center"
                  >
                    <i className="fa-solid fa-plus text-primary"></i>
                  </button>
                </div>
              </div>
            </td>
            <td className="lg:py-7 lg:border-b">
              <p className="text-lg font-medium">
                <span className="lg:hidden">Sub Total:</span>{" "}
                {item.rowTotalInclTax}
              </p>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CartTable;
