import React from "react";

const FooterNewsLetterSubscription = () => {
  return (
    <div className="search-box-wrapper relative w-full">
      <input
        type="text"
        name="fullName"
        placeholder="Enter your Email"
        className="w-full h-[50px] rounded-full border border-transparent focus:border-primary outline-none pe-40 pl-5 py-2"
      />
      <button
        title="Subscibe"
        className="btn-primary !absolute right-0 uppercase white-border !min-h-[50px]"
      >
        <span>Subscribe</span>
      </button>
    </div>
  );
};

export default FooterNewsLetterSubscription;
