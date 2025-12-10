"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";

interface NameNumberVDPDialogProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  itemId: number;
  closeLabel: string;
}

const NameNumberVDPDialog = ({
  isOpen,
  onClose,
  url,
  title,
  itemId,
  closeLabel,
}: NameNumberVDPDialogProps) => {
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const formSubmittedRef = useRef(false);

  // Submit form as soon as iframe is mounted
  const handleIframeRef = (iframe: HTMLIFrameElement | null) => {
    if (iframe && !formSubmittedRef.current && url && isOpen) {
      formSubmittedRef.current = true;
      iframeRef.current = iframe;

      // Submit form immediately when iframe is available
      const form = document.createElement("form");
      form.method = "POST";
      form.action = url;
      form.target = `nameNumberVDPIframe-${itemId}`;

      // Add item ID as POST data
      const itemIdInput = document.createElement("input");
      itemIdInput.type = "hidden";
      itemIdInput.name = "item_id";
      itemIdInput.value = itemId.toString();
      form.appendChild(itemIdInput);

      document.body.appendChild(form);
      form.submit();
      form.remove();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
      formSubmittedRef.current = false;
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  const handleIframeLoad = () => {
    setIsIframeLoading(false);
  };

  const handleIframeError = () => {
    setIsIframeLoading(false);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
        <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-full max-w-full h-full -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none flex flex-col">
          <div className="flex justify-between items-center border-b px-5 py-4">
            <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label={closeLabel}
                className="lightgray focus:outline-none"
              >
                <i className="text-lightgray fa-solid fa-xmark"></i>
              </button>
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-hidden p-5 relative">
            {/* Loading Spinner */}
            {isIframeLoading && (
              <div className="absolute inset-0 bg-white bg-opacity-95 flex items-center justify-center z-30">
                <div className="text-center">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-blue-600 rounded-full animate-spin"></div>
                  </div>
                  <p className="mt-6 text-lg font-semibold text-gray-800">
                    Loading...
                  </p>
                </div>
              </div>
            )}

            {/* Iframe */}
            <iframe
              ref={handleIframeRef}
              name={`nameNumberVDPIframe-${itemId}`}
              id={`nameNumberVDPIframe-${itemId}`}
              className="w-full h-full border-0"
              title={title}
              onLoad={handleIframeLoad}
              onError={handleIframeError}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default NameNumberVDPDialog;

