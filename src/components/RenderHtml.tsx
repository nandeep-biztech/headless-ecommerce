"use client";
import { DynamicHTMLRenderer } from "headless-ui-components/Utilities";
import Image from "next/image";

interface Props {
  htmlContent: string;
  components?: Record<string, JSX.Element | string>;
}

const RenderHtml = ({ htmlContent, components }: Props) => {
  return (
    <DynamicHTMLRenderer
      htmlContent={htmlContent}
      components={components ?? {}}
      ImageComponent={Image}
    />
  );
};

export default RenderHtml;
