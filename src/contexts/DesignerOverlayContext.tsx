import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useLocalization } from "./LocalizationContext";

type DesignerFormData = {
  action: string;
  data: Record<string, string | string[]>;
} | null;

interface DesignerOverlayContextType {
  showDesignerOverlay: boolean;
  openDesignerOverlay: (form: DesignerFormData) => void;
  closeDesignerOverlay: () => void;
  designerForm: DesignerFormData;
}

const DesignerOverlayContext = createContext<
  DesignerOverlayContextType | undefined
>(undefined);

export const useDesignerOverlay = () => {
  const ctx = useContext(DesignerOverlayContext);
  if (!ctx)
    throw new Error(
      "useDesignerOverlay must be used within DesignerOverlayProvider"
    );
  return ctx;
};

export const DesignerOverlayProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [showDesignerOverlay, setShowDesignerOverlay] = useState(false);
  const [designerForm, setDesignerForm] = useState<DesignerFormData>(null);
  const [isIframeLoading, setIsIframeLoading] = useState(false);
  const { localization } = useLocalization();

  const openDesignerOverlay = useCallback((form: DesignerFormData) => {
    setDesignerForm(form);
    setShowDesignerOverlay(true);
    setIsIframeLoading(true);
  }, []);

  const closeDesignerOverlay = useCallback(() => {
    setShowDesignerOverlay(false);
    setDesignerForm(null);
    setIsIframeLoading(false);
  }, []);

  // Auto-submit the form to the iframe when overlay opens
  useEffect(() => {
    if (showDesignerOverlay && designerForm) {
      document.body.classList.add("overflow-hidden");

      const form = document.createElement("form");
      form.method = "POST";
      form.action = designerForm.action;
      form.target = "designer-tool-iframe";
      Object.entries(designerForm.data).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = Array.isArray(value) ? value.join(",") : value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
      form.remove();
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showDesignerOverlay, designerForm]);

  return (
    <DesignerOverlayContext.Provider
      value={{
        showDesignerOverlay,
        openDesignerOverlay,
        closeDesignerOverlay,
        designerForm,
      }}
    >
      {children}
      {showDesignerOverlay && designerForm && (
        <>
          <div className="gd-iframe fixed z-[9999] top-0 right-0 bottom-0 left-20 bg-white shadow-2xl">
            <div className="h-full relative">
              {/* Enhanced Header Bar */}
              <div className="absolute top-0 left-0 right-0 h-16 z-20 flex items-center justify-between px-6">
                <div className="flex items-center space-x-3"></div>

                {/* Enhanced Close Button */}
                <button
                  aria-label={localization.customer.label.close}
                  className="group bg-white hover:bg-red-50 text-gray-600 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 px-4 py-2 border border-gray-200 hover:border-red-300 rounded-lg flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md"
                  onClick={closeDesignerOverlay}
                  title={localization.customer.label.close}
                >
                  <i className="fa-solid fa-xmark text-lg group-hover:scale-110 transition-transform duration-200"></i>
                </button>
              </div>

              {/* Loading Spinner with Enhanced Design */}
              {isIframeLoading && (
                <div className="absolute inset-0 bg-white bg-opacity-95 flex items-center justify-center z-30">
                  <div className="text-center">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
                      <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                    <div className="mt-6 space-y-2">
                      <p className="text-lg font-semibold text-gray-800">
                        {localization.general.loading}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-center space-x-1">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Iframe with Top Margin for Header */}
              <iframe
                id="designer-tool-iframe"
                name="designer-tool-iframe"
                className="w-full h-full border-0 mt-16"
                onLoad={() => setIsIframeLoading(false)}
                onError={() => setIsIframeLoading(false)}
              />
            </div>
          </div>
          <div className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-[999]"></div>
        </>
      )}
    </DesignerOverlayContext.Provider>
  );
};
