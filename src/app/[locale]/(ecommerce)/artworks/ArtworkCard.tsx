import { Artwork } from "@/types/artwork";
import { useAppConfig } from "headless-ui-components";

interface ArtworkCardProps {
	artwork: Artwork;
	onClickPopup?: boolean;
	containerClassName?: string;
	imageContainerClassName?: string;
	imageClassName?: string;
	imageDetailsContainerClassName?: string;
	productDetailsContainerClassName?: string;
	productDetailsTitleClassName?: string;
	productDetailsArtistNameClassName?: string;
	onPopUpClick?: (artwork: Artwork) => void;
}
const ArtworkCard = ({
	artwork,
	onClickPopup = false,
	containerClassName = "",
	imageContainerClassName = "mb-4 p-6 relative rounded-lg bg-graybg group overflow-hidden transition duration-100 ease-in hover:bg-zinc-200 cursor-pointer",
	imageClassName = "w-full h-full object-cover",
	imageDetailsContainerClassName = "h-[215px] relative",
	productDetailsContainerClassName = "product-details text-center",
	productDetailsTitleClassName = "title lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block",
	productDetailsArtistNameClassName = "text-sm text-gray-600",
	onPopUpClick,
}: ArtworkCardProps) => {
  const { ImageComponent, LinkComponent } = useAppConfig();

  const cardContent = (
		<div className={imageContainerClassName}>
			<div className={imageDetailsContainerClassName}>
				<ImageComponent
					src={artwork.artworkImage}
					alt={artwork.artworkTitle}
					width={215}
					height={215}
					title={artwork.artworkTitle}
					className={imageClassName}
				/>
			</div>
		</div>
	);

  return (
		<div className={containerClassName}>
			{onClickPopup ? (
				<button
					onClick={() => onPopUpClick?.(artwork)}
					className="w-full text-left bg-transparent"
					aria-label={`View ${artwork.artworkTitle} by ${artwork.artistName}`}
				>
					{cardContent}
				</button>
			) : (
				cardContent
			)}

			<div className={productDetailsContainerClassName}>
				<LinkComponent
					className={productDetailsTitleClassName}
					title={artwork.artworkTitle}
					href={`/artworks/${artwork.id}`}
				>
					{artwork.artworkTitle}
				</LinkComponent>
				<p className={productDetailsArtistNameClassName}>by {artwork.artistName}</p>
			</div>
		</div>
	);
};

export default ArtworkCard;
