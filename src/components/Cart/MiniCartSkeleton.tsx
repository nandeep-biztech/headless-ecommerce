interface Props {
  className?: string;
}

const MiniCartSkeleton = ({
  className = "flex-grow h-full overflow-y-auto p-5 scrollbar *:mb-6",
}: Props) => {
  return (
    <div className={className}>
      <div className="flex items-center">
        <div className="w-[120px]">
          <div className="skeleton h-24 w-full rounded-lg"></div>
        </div>
        <div className="ps-3 w-[calc(100%-120px)]">
          <div className="skeleton h-7 w-full rounded-lg mb-2"></div>
          <div className="skeleton h-7 w-1/2 rounded-lg"></div>
        </div>
      </div>
      <div className="flex items-center">
        <div className="w-[120px]">
          <div className="skeleton h-24 w-full rounded-lg"></div>
        </div>
        <div className="ps-3 w-[calc(100%-120px)]">
          <div className="skeleton h-7 w-full rounded-lg mb-2"></div>
          <div className="skeleton h-7 w-1/2 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default MiniCartSkeleton;
