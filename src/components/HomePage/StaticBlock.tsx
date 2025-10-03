'use client';

import { getBlock } from "@/actions/widget";
import RenderHtml from "@/components/RenderHtml";
import StaticBlockSkeleton from "./StaticBlockSkeleton";
import { useEffect, useState } from "react";

interface Props {
  blockType: string;
}

const StaticBlock = ({ blockType }: Props) => {
  const [htmlData, setHtmlData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const blocksResponse = await getBlock({
          identifier: blockType,
        });
        if (blocksResponse?.data?.htmlData) {
          setHtmlData(blocksResponse.data.htmlData);
        }
      } catch (error) {
        console.error("Error fetching block data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [blockType]);

  if (loading) {
    return <StaticBlockSkeleton blockType={blockType} />;
  }

  if (!htmlData) return null;

  return <RenderHtml htmlContent={htmlData} />;
};

export default StaticBlock;
