import { useState } from "react";

// ProductGallery Component
const ProductGallery = ({ products, onAddToCart }: { products: string[]; onAddToCart: (product: string) => void }) => {
  return (
    <div className="product-gallery bg-white p-8 rounded-lg shadow-lg">
      <h3 className="text-2xl font-semibold mb-4">Product Gallery</h3>
      <div className="product-list flex gap-4">
        {products.map((product, index) => (
          <div key={index} className="product-card bg-gray-100 p-4 rounded-lg">
            <h4 className="font-bold mb-2">{product}</h4>
            <button
              onClick={() => onAddToCart(product)}
              className="bg-blue-500 hover:bg-blue-400 text-white py-2 px-4 rounded-lg"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// TestimonialComponent
const TestimonialComponent = ({ testimonials, onLike }: { testimonials: string[]; onLike: (index: number) => void }) => {
  return (
    <div className="testimonial-container">
      {testimonials.map((testimonial, index) => (
        <div key={index} className="testimonial-card bg-white p-6 rounded-lg shadow-lg hover:scale-105 transition-transform">
          <p className="italic">{testimonial}</p>
          <p className="mt-4 font-bold">Customer {index + 1}</p>
          <button
            onClick={() => onLike(index)}
            className="bg-green-500 hover:bg-green-400 text-white py-1 px-4 rounded-lg mt-2"
          >
            Like
          </button>
        </div>
      ))}
    </div>
  );
};

// ContactForm Component
const ContactForm = ({
  onFormSubmit,
  productCount,
}: {
  onFormSubmit: (data: { name: string; email: string; message: string }) => void;
  productCount: number;
}) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFormSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form flex flex-col gap-4">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleInputChange}
        className="border-2 p-2 rounded-lg"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleInputChange}
        className="border-2 p-2 rounded-lg"
        required
      />
      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleInputChange}
        className="border-2 p-2 rounded-lg"
        required
      />
      <p className="text-sm mt-2">
        You have {productCount} product(s) in your cart.
      </p>
      <button type="submit" className="bg-blue-500 hover:bg-blue-400 text-white py-2 px-4 rounded-lg">
        Send Message
      </button>
    </form>
  );
};

export { ProductGallery, TestimonialComponent, ContactForm };
