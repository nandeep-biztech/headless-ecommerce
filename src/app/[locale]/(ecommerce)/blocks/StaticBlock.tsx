'use client';

import { fetchStaticBlock, StaticBlockType } from "@/actions/widget";
import RenderHtml from "@/components/RenderHtml";
import { useEffect, useState } from "react";

interface Props {
  blockType: StaticBlockType;
}

const StaticBlock = ({ blockType }: Props) => {
  const [htmlData, setHtmlData] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const blocksResponse = await fetchStaticBlock(blockType);
      if (blocksResponse && 'htmlData' in blocksResponse) {
        setHtmlData(blocksResponse.htmlData);
      }
    };
    fetchData();
  }, [blockType]);

  if (!htmlData) return null;
  
  return <RenderHtml htmlContent={htmlData} />;
};

export default StaticBlock;
