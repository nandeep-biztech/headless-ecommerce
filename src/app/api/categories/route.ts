import { NextResponse } from "next/server";

// Helper function to simulate delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET() {
  const categoriesData = [
    {
      id: 1,
      title: "Gear",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63383_1.jpeg",
      },
      product_count: 34,
    },
    {
      id: 2,
      title: "Bags",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63387.jpeg",
      },
      product_count: 14,
    },
    {
      id: 3,
      title: "Fitness Equipment",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63388.jpeg",
      },
      product_count: 11,
    },
    {
      id: 4,
      title: "Watches",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63384.jpeg",
      },
      product_count: 9,
    },
    {
      id: 5,
      title: "Men",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63385.jpeg",
      },
      product_count: 15,
    },
    {
      id: 6,
      title: "Women",
      custom_attributes: {
        image:
          "http://magento.headless.local/media/catalog/category/freepik__candid-image-photography-natural-textures-highly-r__63386.jpeg",
      },
      product_count: 0,
    },
  ];

  const successResponse = {
    status: "success",
    message: "ok",
    data: {
      explore_categories: categoriesData,
    },
  };

  // Wait for 500ms before sending the response
  await delay(1000);

  return NextResponse.json(successResponse, { status: 200 });
}
