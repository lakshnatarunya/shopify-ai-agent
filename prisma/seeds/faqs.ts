import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});
const faqData = [
  {
    category: "Orders",
    question: "How can I track my order?",
    answer:
      "You can track your order using the tracking number available in your Orders section after your order has been shipped.",
    keywords: "track,tracking,shipment,order,status",
  },
  {
    category: "Orders",
    question: "Can I cancel my order?",
    answer:
      "Yes. Orders can be cancelled before they are shipped. Once shipped, cancellation is no longer possible.",
    keywords: "cancel,order,cancellation",
  },
  {
    category: "Orders",
    question: "Can I modify my order after placing it?",
    answer:
      "Orders can only be modified before they enter the processing stage.",
    keywords: "modify,change,update,order",
  },
  {
    category: "Shipping",
    question: "How long does delivery take?",
    answer:
      "Standard delivery usually takes between 3 and 7 business days depending on your location.",
    keywords: "delivery,shipping,time",
  },
  {
    category: "Shipping",
    question: "Do you offer express delivery?",
    answer:
      "Yes. Express delivery is available for selected locations during checkout.",
    keywords: "express,shipping,fast",
  },
  {
    category: "Payments",
    question: "Which payment methods are accepted?",
    answer:
      "We accept Credit Cards, Debit Cards, UPI, Net Banking and major Digital Wallets.",
    keywords: "payment,upi,card,wallet",
  },
  {
    category: "Payments",
    question: "Is Cash on Delivery available?",
    answer:
      "Cash on Delivery is available for eligible products and selected PIN codes.",
    keywords: "cod,cash,delivery,payment",
  },
  {
    category: "Returns",
    question: "What is your return policy?",
    answer:
      "Most products can be returned within 7 days if they are unused and in their original packaging.",
    keywords: "return,refund,policy",
  },
  {
    category: "Returns",
    question: "How long does a refund take?",
    answer:
      "Refunds are usually processed within 5 to 7 business days after the returned item is approved.",
    keywords: "refund,money,return",
  },
  {
    category: "Account",
    question: "How do I reset my password?",
    answer:
      "Click 'Forgot Password' on the login page and follow the instructions sent to your registered email.",
    keywords: "password,login,account",
  },
  {
    category: "Account",
    question: "How can I update my profile?",
    answer:
      "You can update your personal information from the Profile section after logging in.",
    keywords: "profile,account,update",
  },
  {
    category: "Products",
    question: "Are all products covered under warranty?",
    answer:
      "Warranty depends on the product and manufacturer. Please refer to the product page for warranty details.",
    keywords: "warranty,product",
  },
];

export async function seedFAQs() {
  console.log("❓ Seeding FAQs...");

  const createdFAQs = [];

  for (const faq of faqData) {
    const createdFAQ = await prisma.fAQ.upsert({
      where: {
        question: faq.question,
      },
      update: {
        category: faq.category,
        answer: faq.answer,
        keywords: faq.keywords,
      },
      create: {
        category: faq.category,
        question: faq.question,
        answer: faq.answer,
        keywords: faq.keywords,
      },
    });

    createdFAQs.push(createdFAQ);
  }

  console.log(`✅ Successfully seeded ${createdFAQs.length} FAQs.`);

  return createdFAQs;
}