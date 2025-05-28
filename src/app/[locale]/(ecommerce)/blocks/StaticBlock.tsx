'use client';

import { getBlock } from "@/actions/widget";
import RenderHtml from "@/components/RenderHtml";
import { useEffect, useState } from "react";

interface Props {
  blockType: string;
}

const StaticBlock = ({ blockType }: Props) => {
  const [htmlData, setHtmlData] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const blocksResponse = await getBlock({
        identifier: blockType
      });
      if (blocksResponse?.data?.htmlData) {
        setHtmlData(blocksResponse.data.htmlData);
      }
    };
    fetchData();
  }, [blockType]);

  if (!htmlData) return null;
  
  return <RenderHtml htmlContent={htmlData} />;
};

export default StaticBlock;
