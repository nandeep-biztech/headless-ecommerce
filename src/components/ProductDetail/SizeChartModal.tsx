import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import RenderHtml from "../RenderHtml";
import { useLocalization } from "@/contexts/LocalizationContext";

interface SizeChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: string;
}

const SizeChartModal: React.FC<SizeChartModalProps> = ({
  isOpen,
  onClose,
  content,
}) => {
  const { localization } = useLocalization();

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
        <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
          <div className="flex justify-between items-center border-b px-5 py-4">
            <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
              {localization.general.sizeGuide}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label={localization.customer.label.close}
                className="lightgray focus:outline-none"
              >
                <i className="text-lightgray fa-solid fa-xmark"></i>
              </button>
            </Dialog.Close>
          </div>

          <div className="overflow-hidden p-5 relative editor px-html-content">
            <RenderHtml htmlContent={content} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SizeChartModal;
