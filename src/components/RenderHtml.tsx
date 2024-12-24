"use client";
import { DynamicHTMLRenderer } from "headless-ui-components";

interface Props {
  htmlContent: string;
  components?: Record<string, JSX.Element | string>;
}

const RenderHtml = ({ htmlContent, components }: Props) => {
  return (
    <DynamicHTMLRenderer htmlContent={htmlContent} components={components ?? {}} />
  );
};

export default RenderHtml;