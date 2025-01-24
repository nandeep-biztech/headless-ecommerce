"use client";

import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

interface MiniCartProps {
  isOpen: boolean;
  onClose: () => void;
}

const MiniCart: React.FC<MiniCartProps> = ({ isOpen, onClose }) => {
  const { storeURL } = useLocalization();
  const router = useRouter();

  const handleViewCart = () => {
    router.push(`${storeURL}${ROUTES.CART}`);
    onClose();
  };
  return (
    <div className="fixed z-[999]">
      <div
        className={`drawer-content w-full max-w-[475px] overflow-y-auto flex flex-col h-full fixed transform top-0 right-0 bottom-0 bg-white z-[999] transition-all duration-300 ease-in ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between bg-lightbg px-5 py-4 md:py-6 border-b">
          <p className="font-medium lg:text-2xl 3xl:text-3xl">Shopping Cart</p>
          <button
            title="Close"
            onClick={onClose}
            className="bg-transparent rounded-md w-7 h-7 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="flex-grow h-full overflow-y-auto p-5 scrollbar">
          <div className="*:mb-6">
            <div className="flex items-center last:mb-0">
              <div className="w-[120px] p-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                <div className="h-24">
                  <Image
                    className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                    src="/images/product-6.png"
                    title="Rectangle Flags"
                    alt="Rectangle Flags"
                    width="100"
                    height="100"
                  />
                </div>
              </div>
              <div className="ps-3 w-[calc(100%-120px)]">
                <div className="flex items-center justify-between mb-1">
                  <a
                    href="/home"
                    className="title lg:text-lg truncate block"
                    title="Rectangle"
                  >
                    Rectangle Flags 2
                  </a>
                  <p className="font-bold">$72.50</p>
                </div>
                <p>
                  <span className="text-base text-lightgray font-medium">
                    $22.50
                  </span>
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="inline-flex relative ms-4">
                    <button
                      title="Minus Quantity"
                      className="absolute -left-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-minus text-primary"></i>
                    </button>
                    <input
                      type="text"
                      placeholder="1"
                      className="text-center text-slate-900 w-20 h-9 bg-transparent border-y border-black outline-none px-6"
                    />
                    <button
                      title="Plus Quantity"
                      className="absolute -right-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-plus text-primary"></i>
                    </button>
                  </div>
                  <div>
                    <button
                      title="Delete Item"
                      className="bg-transparent rounded-md w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
                    >
                      <i className="fa-regular fa-trash-can text-lightgray"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center last:mb-0">
              <div className="w-[120px] p-3 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition-all duration-100 ease-in hover:bg-zinc-200">
                <div className="h-24">
                  <Image
                    className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                    src="/images/product-1.png"
                    title="Rectangle Flags"
                    alt="Rectangle Flags"
                    width="100"
                    height="100"
                  />
                </div>
              </div>
              <div className="ps-3 w-[calc(100%-120px)]">
                <div className="flex items-center justify-between mb-1">
                  <a
                    href="/home"
                    className="title lg:text-lg truncate block"
                    title="Rectangle"
                  >
                    Rectangle Flags
                  </a>
                  <p className="font-bold">$72.50</p>
                </div>
                <p>
                  <span className="text-base text-lightgray font-medium">
                    $22.50
                  </span>
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="inline-flex relative ms-4">
                    <button
                      title="Minus Quantity"
                      className="absolute -left-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-minus text-primary"></i>
                    </button>
                    <input
                      type="text"
                      placeholder="1"
                      className="text-center text-slate-900 w-20 h-9 bg-transparent border-y border-black outline-none px-6"
                    />
                    <button
                      title="Plus Quantity"
                      className="absolute -right-4 w-9 h-9 border border-black rounded-full flex items-center justify-center"
                    >
                      <i className="fa-solid fa-plus text-primary"></i>
                    </button>
                  </div>
                  <div>
                    <button
                      title="Delete Item"
                      className="bg-transparent rounded-md w-8 h-8 flex items-center justify-center transition-all duration-300 ease-in hover:bg-lightgray/15"
                    >
                      <i className="fa-regular fa-trash-can text-lightgray"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-5 border-t">
          <div className="flex items-center justify-between">
            <p className="font-medium lg:text-lg 4xl:text-xl">Cart Total</p>
            <p className="text-lg lg:text-xl 4xl:text-2xl font-bold">$72.50</p>
          </div>
          <button
            title="View Cart"
            className="w-full my-3 md:my-5 btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
            onClick={handleViewCart}
          >
            <span>View Cart</span>
          </button>
          <button
            title="Proceed To Checkout"
            className="btn btn-primary w-full uppercase"
          >
            <span>Proceed To checkout</span>
          </button>
        </div>
      </div>
      {isOpen && (
        <div
          className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
            isOpen ? "opacity-60" : "opacity-0"
          }`}
        ></div>
      )}
    </div>
  );
};

export default MiniCart;
