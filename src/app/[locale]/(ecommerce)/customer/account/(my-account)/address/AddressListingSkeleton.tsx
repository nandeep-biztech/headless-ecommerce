import React from "react";

const AddressListingSkeleton = ({ className = "grid grid-cols-1 xl:grid-cols-2 gap-8" }: { className?: string }) => {
  return (
    <div className={className}>
      <div className="p-5 border rounded-lg">
        <div className="skeleton w-full h-8 rounded-lg mb-3"></div>
        <div className="skeleton w-11/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
      </div>
      <div className="p-5 border rounded-lg">
        <div className="skeleton w-full h-8 rounded-lg mb-3"></div>
        <div className="skeleton w-11/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
      </div>
      <div className="p-5 border rounded-lg">
        <div className="skeleton w-full h-8 rounded-lg mb-3"></div>
        <div className="skeleton w-11/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
      </div>
      <div className="p-5 border rounded-lg">
        <div className="skeleton w-full h-8 rounded-lg mb-3"></div>
        <div className="skeleton w-11/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
        <div className="skeleton w-9/12 h-6 rounded-lg mb-1.5"></div>
      </div>
    </div>
  );
};

export default AddressListingSkeleton;
