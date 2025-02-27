const CartFormSkeleton = () => {
  return (
    <div>
      <div className="mb-4 md:mb-10">
        <div className="flex gap-x-3">
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
          <div className="skeleton rounded-lg h-9 w-9"></div>
        </div>
      </div>
      <div className="mb-4 md:mb-10">
        <div className="flex gap-x-3">
          <div className="skeleton rounded-sm h-9 w-9"></div>
          <div className="skeleton rounded-sm h-9 w-9"></div>
          <div className="skeleton rounded-sm h-9 w-9"></div>
          <div className="skeleton rounded-sm h-9 w-9"></div>
        </div>
      </div>
      <div className="mb-10">
        <div className="skeleton rounded-lg h-5 w-24 mb-2"></div>
        <div className="skeleton rounded-lg h-10 w-full"></div>
      </div>
      <div className="mb-10">
        <div className="skeleton rounded-lg h-5 w-24 mb-2"></div>
        <div className="skeleton rounded-lg h-10 w-full"></div>
      </div>
    </div>
  );
};

export default CartFormSkeleton;
