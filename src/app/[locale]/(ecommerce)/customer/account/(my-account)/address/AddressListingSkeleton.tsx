import React from 'react'

const AddressListingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <div className="p-5 border rounded-lg">
        <div className="flex justify-between items-center mb-2.5">
          <p className="lg:text-lg 2xl:text-xl font-medium"></p>
          <div className="flex gap-x-1">
            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl"></p>
          </div>
        </div>
        <p className="text-lightgray xl:text-lg mb-1.5"></p>
        <p className="flex mb-1.5 gap-x-0.5">
          <span className="text-lightgray xl:text-lg"></span>
          <a className="text-lightgray xl:text-lg"></a>
        </p>
        <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0"
          >
            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in"></span>
          </button>
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0"
          >
            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in"></span>
          </button>
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
          >
            <span className="underline underline-offset-2 font-bold"></span>
          </button>
        </div>
      </div>
      <div className="p-5 border rounded-lg">
        <div className="flex justify-between items-center mb-2.5">
          <p className="lg:text-lg 2xl:text-xl font-medium"></p>
          <div className="flex gap-x-1">
            <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl"></p>
          </div>
        </div>
        <p className="text-lightgray xl:text-lg mb-1.5"></p>
        <p className="flex mb-1.5 gap-x-0.5">
          <span className="text-lightgray xl:text-lg"></span>
          <a className="text-lightgray xl:text-lg"></a>
        </p>
        <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0"
          >
            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in"></span>
          </button>
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0"
          >
            <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in"></span>
          </button>
          <button
            className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
          >
            <span className="underline underline-offset-2 font-bold"></span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddressListingSkeleton
