import fs from "fs";
import path from "path";

// Interface matching the actual API response structure (camelCase after middleware conversion)
export interface ApiBanner {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
  sortOrder: string;
}

export interface ProcessedBanner extends ApiBanner {
  localImageUrl?: string;
}

export interface ImageProcessingResult {
  success: boolean;
  processedBanners: ProcessedBanner[];
  errors: string[];
}

/**
 * Downloads an image from URL and saves it to the public directory
 */
async function downloadImage(
  imageUrl: string,
  filename: string
): Promise<string | null> {
  try {
    const publicDir = path.join(process.cwd(), "public", "images", "banners");
    const filePath = path.join(publicDir, filename);

    // Check if image already exists locally
    if (fs.existsSync(filePath)) {
      console.log(`Image already exists locally: ${filename}`);
      return `/images/banners/${filename}`;
    }

    // Ensure directory exists
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    // Add timeout to prevent hanging
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const response = await fetch(imageUrl, {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const buffer = await response.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(buffer));

    console.log(`Downloaded image: ${filename}`);
    // Return the public URL path
    return `/images/banners/${filename}`;
  } catch (error) {
    console.error(`Failed to download image ${imageUrl}:`, error);
    // Return the original URL as fallback instead of null
    console.warn(`Using original URL as fallback: ${imageUrl}`);
    return imageUrl;
  }
}

/**
 * Extracts image URLs from HTML content
 */
export function extractImageUrlsFromHtml(htmlContent: string): string[] {
  const imgTagRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  const imageUrls: string[] = [];
  let match;

  while ((match = imgTagRegex.exec(htmlContent)) !== null) {
    const imageUrl = match[1];
    if (
      imageUrl &&
      !imageUrl.startsWith("/") &&
      !imageUrl.startsWith("data:")
    ) {
      imageUrls.push(imageUrl);
    }
  }

  return imageUrls;
}

/**
 * Generates a filename from the original URL
 */
function generateImageFilename(originalUrl: string): string {
  const url = new URL(originalUrl);
  const pathname = url.pathname;
  const filename = path.basename(pathname);

  // If no filename in URL, generate a simple one with original extension
  if (!filename || filename === "/") {
    const extension = path.extname(pathname);
    return `banner${extension}`;
  }

  return filename;
}

/**
 * Processes banner data to download and store images locally
 */
export async function processBannerImages(
  banners: ApiBanner[]
): Promise<ImageProcessingResult> {
  const processedBanners: ProcessedBanner[] = [];
  const errors: string[] = [];

  try {
    // Process banner images from description HTML content
    for (let i = 0; i < banners.length; i++) {
      const banner = banners[i];
      const processedBanner: ProcessedBanner = { ...banner };

      // Extract images from banner description HTML
      if (banner.description) {
        const htmlImages = extractImageUrlsFromHtml(banner.description);

        for (const imageUrl of htmlImages) {
          const filename = generateImageFilename(imageUrl);
          const localUrl = await downloadImage(imageUrl, filename);

          if (localUrl) {
            // Replace the original URL with local URL in the description
            processedBanner.description = processedBanner.description.replace(
              imageUrl,
              localUrl
            );
          } else {
            // Keep original URL if download fails
            console.warn(
              `Keeping original URL for failed download: ${imageUrl}`
            );
          }
        }
      }

      // Also process imageUrl if it exists (for backward compatibility)
      if (banner.imageUrl) {
        const filename = generateImageFilename(banner.imageUrl);
        const localUrl = await downloadImage(banner.imageUrl, filename);

        if (localUrl) {
          processedBanner.localImageUrl = localUrl;
          processedBanner.imageUrl = localUrl; // Replace with local URL
        } else {
          // Keep original URL if download fails
          console.warn(
            `Keeping original imageUrl for failed download: ${banner.imageUrl}`
          );
        }
      }

      processedBanners.push(processedBanner);
    }

    return {
      success: errors.length === 0,
      processedBanners,
      errors,
    };
  } catch (error) {
    console.error("Error processing banner images:", error);
    return {
      success: false,
      processedBanners: banners.map((banner) => ({ ...banner })),
      errors: [error instanceof Error ? error.message : "Unknown error"],
    };
  }
}

/**
 * Cleans up old banner images (optional utility)
 */
export function cleanupOldBannerImages(
  maxAge: number = 7 * 24 * 60 * 60 * 1000
): void {
  try {
    const publicDir = path.join(process.cwd(), "public", "images", "banners");

    if (!fs.existsSync(publicDir)) {
      return;
    }

    const files = fs.readdirSync(publicDir);
    const now = Date.now();

    files.forEach((file) => {
      const filePath = path.join(publicDir, file);
      const stats = fs.statSync(filePath);

      if (now - stats.mtime.getTime() > maxAge) {
        fs.unlinkSync(filePath);
        console.log(`Cleaned up old banner image: ${file}`);
      }
    });
  } catch (error) {
    console.error("Error cleaning up old banner images:", error);
  }
}
