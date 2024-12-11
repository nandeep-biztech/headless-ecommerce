"use client";
import { DynamicHTMLRenderer } from "headless-ui-components";

interface Props {
  htmlContent: string;
}

const RenderHtml = ({ htmlContent }: Props) => {
  return <DynamicHTMLRenderer htmlContent={htmlContent} components={{}} />;
};

export default RenderHtml;
