interface ExploreDesignsTabProps {
  content?: React.ReactNode;
}

const ExploreDesignsTab = ({ content }: ExploreDesignsTabProps) => {
  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="text-center py-12" id="brand-list-layout">
        {content || (
          <p className="text-gray-500">Explore Designs content will go here</p>
        )}
      </div>
    </section>
  );
};

export default ExploreDesignsTab;
