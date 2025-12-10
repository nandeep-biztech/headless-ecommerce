import { useLogoContext } from "@/contexts/LogoContext";
import DisableGuestCheckoutPopup from "./DisableGuestCheckoutPopup";

import { useState } from "react";
import dynamic from "next/dynamic";

const MiniCart = dynamic(() => import("@/components/Cart/Minicart"), {
  ssr: false,
});

const MiniCartWrapper = () => {
  const { isDrawerOpen, setIsDrawerOpen } = useLogoContext();
  const [isDisableGuestCheckoutOpen, setIsDisableGuestCheckoutOpen] =
    useState(false);
  const onClose = () => {
    setIsDrawerOpen(false);
  };
  return (
    <div className="fixed z-[999]">
      <div
        className={`drawer-content w-full max-w-[475px] overflow-y-auto flex flex-col h-full fixed transform top-0 right-0 bottom-0 bg-white z-[999] transition-all duration-300 ease-in ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {isDrawerOpen && (
          <MiniCart
            onClose={onClose}
            setIsDisableGuestCheckoutOpen={setIsDisableGuestCheckoutOpen}
          />
        )}
      </div>
      {isDrawerOpen && (
        <button
          type="button"
          aria-label="Close cart"
          className={`fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out ${
            isDrawerOpen ? "opacity-60" : "opacity-0"
          }`}
          onClick={onClose}
        ></button>
      )}
      {isDisableGuestCheckoutOpen && (
        <DisableGuestCheckoutPopup
          isDisableGuestCheckoutOpen={isDisableGuestCheckoutOpen}
          setIsDisableGuestCheckoutOpen={setIsDisableGuestCheckoutOpen}
        />
      )}
    </div>
  );
};

export default MiniCartWrapper;
