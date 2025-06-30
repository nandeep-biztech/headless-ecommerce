import React from "react";

const CartSummarySkeleton = ({
  className = "w-full mt-5 xl:mt-0",
}: {
  className?: string;
}) => {
  return (
    <div className={className}>
      <div className="space-y-4">
        <div className="border-b pb-4">
          <div className="skeleton rounded-lg w-full h-8"></div>
        </div>
        <div className="border-b pb-4">
          <div className="skeleton rounded-lg w-full h-8"></div>
        </div>
        <div className="border-b pb-4">
          <div className="skeleton rounded-lg w-full h-8"></div>
        </div>
        <div className="border-b pb-4">
          <div className="skeleton rounded-lg w-full h-8"></div>
        </div>
        <div>
          <div className="skeleton rounded-lg w-full h-10"></div>
        </div>
      </div>
    </div>
  );
};

const FullSummarySkeleton = () => {
  return (
    <section>
      <div className="container">
        <div className="flex flex-wrap"></div>
        <div className="w-full mt-5 xl:mt-0">
          <div className="space-y-4">
            <div className="border-b pb-4">
              <div className="skeleton rounded-lg w-full h-8"></div>
            </div>
            <div className="border-b pb-4">
              <div className="skeleton rounded-lg w-full h-8"></div>
            </div>
            <div className="border-b pb-4">
              <div className="skeleton rounded-lg w-full h-8"></div>
            </div>
            <div className="border-b pb-4">
              <div className="skeleton rounded-lg w-full h-8"></div>
            </div>
            <div>
              <div className="skeleton rounded-lg w-full h-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartSummarySkeleton;

export { FullSummarySkeleton };
