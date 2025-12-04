import React from "react";
import { useAppConfig } from "headless-ui-components/contexts";

interface ArtistDetailsProps {
  logoUrl?: string;
  artistName: string;
  artistPageUrl?: string;
  containerClassName?: string;
  imageContainerClassName?: string;
  imageClassName?: string;
  textContainerClassName?: string;
  textClassName?: string;
  linkClassName?: string;
}

const ArtistDetails = ({
  logoUrl,
  artistName,
  artistPageUrl,
  containerClassName="flex items-center gap-3 mb-4",
  imageContainerClassName="flex-shrink-0",
  imageClassName="rounded-full object-cover",
  textContainerClassName="flex-1",
  textClassName="text-sm md:text-base text-gray-700",
  linkClassName="underline hover:text-primary transition-colors duration-300",
}: ArtistDetailsProps) => {
  const { LinkComponent, ImageComponent, localization } = useAppConfig();
  if (!artistName) {
    return null;
  }

  return (
    <div className={containerClassName}>
      {logoUrl && (
        <div className={imageContainerClassName}>
          <ImageComponent
            src={logoUrl}
            alt={`${artistName} logo`}
            width={48}
            height={48}
            className={imageClassName}
          />
        </div>
      )}
      <div className={textContainerClassName}>
        <p className={textClassName}>
          {localization.products.designedAndSoldBy}{" "}
          {artistPageUrl ? (
            <LinkComponent
              href={artistPageUrl}
              tabIndex={0}
              className={linkClassName}
            >
              {artistName}
            </LinkComponent>
          ) : (
            <span className={linkClassName}>{artistName}</span>
          )}
        </p>
      </div>
    </div>
  );
};

export default ArtistDetails;

