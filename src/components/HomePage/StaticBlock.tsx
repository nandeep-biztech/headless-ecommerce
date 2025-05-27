import { fetchStaticBlock, StaticBlockType } from "@/actions/widget";
import RenderHtml from "@/components/RenderHtml";

interface Props {
  blockType: StaticBlockType;
}

const StaticBlock = async ({ blockType }: Props) => {
  const blocksResponse = await fetchStaticBlock(blockType);
  if (!blocksResponse || !('htmlData' in blocksResponse)) return null;
  const htmlData = blocksResponse.htmlData;
  return htmlData && <RenderHtml htmlContent={htmlData} />;
};

export default StaticBlock;
