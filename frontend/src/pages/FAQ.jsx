import { useState } from "react";

const faqs = [
  {
    question: "What is Riwaaz Couture?",
    answer:
      "Riwaaz Couture is an e-commerce platform that brings traditional attire from all 28 states of India to your doorstep.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is placed, you will receive an email with a tracking ID and link to track your shipment in real-time.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major debit/credit cards, UPI, net banking, and Cash on Delivery (COD) in selected regions.",
  },
  {
    question: "Do you offer returns or exchanges?",
    answer:
      "Yes, we have a 7-day return and exchange policy for all items, provided they are unused and in original packaging.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach us via the Contact Us page, or email us directly at support@riwaaz.com.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-3xl p-6 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Frequently Asked Questions 🙋‍♀️</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-xl shadow-sm bg-gray-50"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-4 py-3 flex justify-between items-center font-medium text-lg"
              >
                {faq.question}
                <span className="text-xl">{openIndex === index ? "−" : "+"}</span>
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
