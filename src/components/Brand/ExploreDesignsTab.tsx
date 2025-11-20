import React from "react";

interface ExploreDesignsTabProps {
  content?: React.ReactNode;
}

const ExploreDesignsTab = ({ content }: ExploreDesignsTabProps) => {
  return (
    <div className="text-center py-12">
      {content || (
        <p className="text-gray-500">Explore Designs content will go here</p>
      )}
    </div>
  );
};

export default ExploreDesignsTab;
