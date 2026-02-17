import React from 'react';
import { EasyZoomOnHover } from "easy-magnify";

interface EasyMagnifyProps {
    type: "main" | "thumbnail";
    configuration: {
        divClass: string;
        imageConfig: {
            src: string;
            alt: string;
            title: string;
            imageClass: string;
            width: string;
            height: string;
        };
    };
    ImageComponent: React.ComponentType<any>;
    distance: number;
    zoomContainerWidth: number;
    zoomContainerHeight: number;
    zoomLensScale: number;
    isMobile: boolean;
}

export default function EasyMagnify({
    type,
    configuration,
    ImageComponent,
    distance = 10,
    zoomContainerWidth = 500,
    zoomContainerHeight = 500,
    zoomLensScale = 3,
    isMobile,
}: EasyMagnifyProps) {
    if (type === "thumbnail" || isMobile) {
        return (
            <div className={configuration.divClass}>
                <ImageComponent
                    src={configuration.imageConfig.src}
                    alt={configuration.imageConfig.alt}
                    title={configuration.imageConfig.title}
                    className={configuration.imageConfig.imageClass}
                    width={parseInt(configuration.imageConfig.width)}
                    height={parseInt(configuration.imageConfig.height)}
                    sizes={type === "thumbnail" ? "(max-width: 768px) 80px, 100px" : undefined}
                />
            </div>
        );
    }
    return (
        <div className={configuration.divClass}>
            <EasyZoomOnHover
                loadingIndicator={<div className="skeleton rounded-lg w-full h-full"></div>}
                mainImage={{
                    src: configuration.imageConfig.src,
                    alt: configuration.imageConfig.alt,
                    width: parseInt(configuration.imageConfig.width),
                    height: parseInt(configuration.imageConfig.height)
                }}
                zoomImage={{
                    src: configuration.imageConfig.src,
                    alt: configuration.imageConfig.alt,
                }}
                distance={distance}
                zoomContainerWidth={zoomContainerWidth}
                zoomContainerHeight={zoomContainerHeight}
                zoomLensScale={zoomLensScale}
            />
        </div>
    );
}

