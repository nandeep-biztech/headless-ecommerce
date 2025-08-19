import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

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

const DesignerOverlayContext = createContext<DesignerOverlayContextType | undefined>(undefined);

export const useDesignerOverlay = () => {
  const ctx = useContext(DesignerOverlayContext);
  if (!ctx) throw new Error("useDesignerOverlay must be used within DesignerOverlayProvider");
  return ctx;
};

export const DesignerOverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showDesignerOverlay, setShowDesignerOverlay] = useState(false);
  const [designerForm, setDesignerForm] = useState<DesignerFormData>(null);

  const openDesignerOverlay = useCallback((form: DesignerFormData) => {
    setDesignerForm(form);
    setShowDesignerOverlay(true);
  }, []);

  const closeDesignerOverlay = useCallback(() => {
    setShowDesignerOverlay(false);
    setDesignerForm(null);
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
      value={{ showDesignerOverlay, openDesignerOverlay, closeDesignerOverlay, designerForm }}
    >
      {children}
      {showDesignerOverlay && designerForm && (
       <>
        <div className="gd-iframe fixed z-[9999] top-0 right-0 bottom-0 left-20 bg-white">
          <div className="h-full">
            <button
              className="absolute top-2 right-2 z-10"
              onClick={closeDesignerOverlay}
            >
              Close
            </button>
            <iframe
              id="designer-tool-iframe"
              name="designer-tool-iframe"
              className="w-full h-full border-0"
              title="Designer Tool"
            />
          </div>
        </div>
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-[999]"></div>
       </>
      )}
    </DesignerOverlayContext.Provider>
  );
};
