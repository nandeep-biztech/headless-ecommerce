import { NextResponse } from "next/server";

// Define the response structure
interface ContentResponse {
  htmlContent: string;
}

export async function GET(): Promise<NextResponse<ContentResponse>> {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // 2 seconds delay
  // HTML content that includes placeholders for React components
  const htmlContent = `
    <div class="hero-section bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-12">
      <h1 class="text-4xl font-bold mb-6">Welcome to Our Amazing Store</h1>
      <p class="mb-4">Check out our latest products and enjoy exclusive discounts!</p>
      <button class="bg-yellow-500 hover:bg-yellow-400 text-lg py-2 px-4 rounded-lg transition-colors">
        Explore Now
      </button>
      {{ProductGallery}}
    </div>
    <div class="testimonials-section bg-gray-200 py-16">
      <h2 class="text-3xl text-center font-semibold mb-8">What Our Customers Say</h2>
      <div class="testimonial-list flex justify-center gap-4">
        {{TestimonialComponent}}
      </div>
    </div>
    <div class="contact-section bg-white py-12 px-6">
      <h3 class="text-2xl font-bold mb-4">Contact Us</h3>
      {{ContactForm}}
    </div>
  `;

  // Return a response with the HTML content wrapped in a JSON object
  return NextResponse.json({ htmlContent });
}
