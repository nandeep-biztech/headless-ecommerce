export async function GET() {
  return Response.json({
    status: "success",
    message: "FAQs retrieved successfully",
    data: {
      faq: [
        {
          question: "What are your shipping options?",
          answer:
            "We offer standard (3-5 days) and express (1-2 days) shipping options.",
        },
        {
          question: "Do you ship internationally?",
          answer: "Yes, we ship to most countries worldwide.",
        },
        {
          question: "What is your return policy?",
          answer:
            "We offer a 30-day return policy for unused items in their original packaging. Return shipping costs may apply.",
        },
        {
          question: "How can I track my order?",
          answer:
            "Once your order ships, you'll receive a tracking number via email that you can use to monitor your delivery status.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay.",
        },
        {
          question: "How do I contact customer service?",
          answer:
            "You can reach our customer service team via email at support@example.com or by phone at 1-800-123-4567, Monday through Friday, 9am-5pm EST.",
        },
        {
          question: "Are my payment details secure?",
          answer:
            "Yes, we use industry-standard SSL encryption to protect your payment information and never store your full credit card details.",
        },
        {
          question: "Do you offer gift wrapping?",
          answer:
            "Yes, we offer gift wrapping services for an additional $5 per item. You can select this option during checkout.",
        },
      ],
    },
  });
}
