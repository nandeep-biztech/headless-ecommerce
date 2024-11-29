"use client";
import { DynamicHTMLRenderer } from "headless-ui-components";
import {
  ContactForm,
  ProductGallery,
  TestimonialComponent,
} from "./ProductComponents";
import { useEffect, useState } from "react";

const RenderComponent = () => {
  const [cart, setCart] = useState<string[]>([]);
  const [likes, setLikes] = useState([0, 0]); // Track likes for each testimonial
  const [htmlContent, setHtmlContent] = useState<string>("");

  const products = ["Product 1", "Product 2", "Product 3"];
  const testimonials = [
    "Best purchase I’ve ever made!",
    "Amazing customer service and fast delivery.",
  ];

  // Handle adding a product to the cart
  const handleAddToCart = (product: string) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // Handle liking a testimonial
  const handleLike = (index: number) => {
    const updatedLikes = [...likes];
    updatedLikes[index]++;
    setLikes(updatedLikes);
  };

  // Handle form submission
  const handleFormSubmit = (data: {
    name: string;
    email: string;
    message: string;
  }) => {
    alert(
      `Form submitted! \nName: ${data.name} \nEmail: ${data.email} \nMessage: ${data.message}`
    );
  };

  // Fetch HTML content from the API
  useEffect(() => {
    const fetchHtmlContent = async () => {
      const response = await fetch("/api/content");
      const data = await response.json();
      setHtmlContent(data.htmlContent);
    };

    fetchHtmlContent();
  }, []);
  // Define the components to replace in the HTML
  const components = {
    ProductGallery: (
      <ProductGallery products={products} onAddToCart={handleAddToCart} />
    ),
    TestimonialComponent: (
      <TestimonialComponent testimonials={testimonials} onLike={handleLike} />
    ),
    ContactForm: (
      <ContactForm onFormSubmit={handleFormSubmit} productCount={cart.length} />
    ),
  };

  return (
    <div>
      {htmlContent ? (
        <>
          <DynamicHTMLRenderer
            htmlContent={htmlContent}
            components={components}
          />
          <div>
            <h2>Cart: {cart.join(", ")}</h2>
            <h2>Likes: {likes.join(", ")}</h2>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default RenderComponent;
