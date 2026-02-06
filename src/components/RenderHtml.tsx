"use client";

import Image from "next/image";
import type { JSX } from "react";
import Link from "next/link";
import { useLocalization } from "@/contexts/LocalizationContext";
import { DynamicHTMLRenderer } from "headless-ui-components/DynamicHTMLRenderer";

interface Props {
  htmlContent: string;
  components?: Record<string, JSX.Element | string>;
}

const RenderHtml = ({ htmlContent, components }: Props) => {
  const { storeURL } = useLocalization();

  return (
    <DynamicHTMLRenderer
      htmlContent={htmlContent}
      components={components ?? {}}
      ImageComponent={Image}
      LinkComponent={Link}
      storeURL={storeURL}
      readMoreCollapsedLength={20}
    />
  );
};

export default RenderHtml;
