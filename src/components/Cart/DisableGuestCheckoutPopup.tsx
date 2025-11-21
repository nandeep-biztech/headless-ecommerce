import { useLocalization } from "@/contexts/LocalizationContext";
import * as Dialog from "@radix-ui/react-dialog";
import LoginView from "../Auth/LoginView";

const DisableGuestCheckoutPopup = ({
  isDisableGuestCheckoutOpen,
  setIsDisableGuestCheckoutOpen,
}: {
  isDisableGuestCheckoutOpen: boolean;
  setIsDisableGuestCheckoutOpen: (isOpen: boolean) => void;
}) => {
  const { localization } = useLocalization();

  return (
    <div className="flex flex-wrap md:flex-nowrap gap-2 *:max-[767px]:w-full mt-2 md:mt-0 md:overflow-hidden">
      <Dialog.Root
        open={isDisableGuestCheckoutOpen}
        onOpenChange={setIsDisableGuestCheckoutOpen}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
          <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[80%] max-w-[1500px] -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
            <div className="pt-10 md:pt-5 p-5 relative max-h-[80dvh] scrollbar overflow-y-auto">
              <Dialog.Close asChild>
                <button
                  aria-label={localization.customer.label.close}
                  className="absolute top-0 right-0 bg-primary px-2 py-1 focus:outline-none"
                >
                  <i className="text-white fa-solid fa-xmark"></i>
                </button>
              </Dialog.Close>
              <LoginView
                isFormInDisableGuestCheckoutPopup={true}
                setIsDisableGuestCheckoutOpen={setIsDisableGuestCheckoutOpen}
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default DisableGuestCheckoutPopup;
