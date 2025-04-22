import { useCallback } from "react";

const useDesignerTool = () => {
  const redirectToDesignerTool = useCallback((
    designerLink: string,
    designerToolData: Record<string, string>
  ) => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = designerLink;
    const data = designerToolData;

    Object.entries(data).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  }, []);

  return {
    redirectToDesignerTool
  };
};

export { useDesignerTool };
