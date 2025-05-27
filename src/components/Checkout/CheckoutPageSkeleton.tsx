import React from "react";
import CartSummarySkeleton from "@/components/Cart/CartSummarySkeleton";
import MiniCartSkeleton from "@/components/Cart/MiniCartSkeleton";

const ShippingAddressSkeleton = () => {
  return (
    <div className="space-y-3">
      <div className="skeleton rounded-lg w-full h-8"></div>
      <div className="skeleton rounded-lg w-full h-8"></div>
      <div className="skeleton rounded-lg w-full h-8"></div>
    </div>
  );
};

const ShippingMethodSkeleton = () => {
  return (
    <div className="space-y-3">
      <div className="skeleton rounded-lg w-full h-8"></div>
      <div className="skeleton rounded-lg w-full h-8"></div>
    </div>
  );
};

const PaymentMethodSkeleton = ({
  className = "space-y-3",
}: {
  className?: string;
}) => {
  return (
    <div className={className}>
      <div className="skeleton rounded-lg w-full h-8"></div>
      <div className="skeleton rounded-lg w-full h-8"></div>
    </div>
  );
};

const CheckoutPageSkeleton = () => {
  return (
    <section className="">
      <div className="container">
        <div className="p-6 space-y-6 animate-pulse">
          {/* Login Section Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            <div className="border rounded-lg p-3 lg:p-5 h-fit">
              {/* Shipping Address Skeleton */}
              <ShippingAddressSkeleton />
            </div>
            <div className="*:mb-8 ">
              {/* Shipping Methods Skeleton */}
              <div className="border rounded-lg p-3 lg:p-5 h-fit">
                <ShippingMethodSkeleton />
              </div>

              {/* Payment Options Skeleton */}
              <div className="border rounded-lg p-3 lg:p-5 h-fit">
                <PaymentMethodSkeleton />
                <div className="mt-10 space-y-3">
                  <div className="skeleton rounded-lg w-full h-8"></div>
                  <div className="skeleton rounded-lg w-3/4 h-8"></div>
                  <div className="skeleton rounded-lg w-3/4 h-8"></div>
                </div>
              </div>
            </div>
            <div className="bg-lightbg md:col-start-2 md:col-end-3 md:row-start-1 xl:col-start-3 border rounded-lg p-3 lg:p-5 h-fit">
              <div className="border-b mb-5 pb-5">
                <div className="skeleton rounded-lg w-40 h-12"></div>
              </div>
              <div className="border-b mb-5 pb-5">
                <div className="skeleton rounded-lg w-full h-8"></div>
              </div>
              <MiniCartSkeleton className="flex-grow h-full overflow-y-auto pt-8 scrollbar *:mb-6 border-b pb-5" />
              <CartSummarySkeleton className="w-full mt-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPageSkeleton;

export {
  ShippingMethodSkeleton,
  PaymentMethodSkeleton,
  ShippingAddressSkeleton,
};
