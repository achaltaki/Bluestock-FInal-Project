// src/components/FAQ.jsx
import React, { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqData = [
  {
    question: "How to subscribe to an IPO?",
    answer: (
      <ul className="list-disc ml-5 space-y-1">
        <li>Login to your respective service provider.</li>
        <li>Click on the IPO button.</li>
        <li>Select the IPO you want to bid and enter the relevant details.</li>
        <li>Your subscription will be completed once you make the payment or give permission.</li>
      </ul>
    )
  },
  {
    question: "Should I buy an IPO first day?",
    answer: "It depends on the IPO's demand, fundamentals, and risk profile. Research before investing."
  },
  {
    question: "How do you know if an IPO is good?",
    answer: "Look at the company's fundamentals, IPO valuation, industry outlook, and promoter history."
  },
  {
    question: "How to check IPO start date?",
    answer: "IPO start dates are available on the stock exchange website and your broker's platform."
  },
  {
    question: "What is issue size?",
    answer: "Issue size is the total value of shares offered in an IPO."
  },
  {
    question: "How many shares in a lot?",
    answer: "The number of shares per lot is defined in the IPO prospectus. It varies IPO to IPO."
  },
  {
    question: "How is the lot size calculated?",
    answer: "It's determined by the issuer based on share price and retail investor affordability."
  },
  {
    question: "Who decides the IPO price band?",
    answer: "The company and its merchant bankers decide the price band."
  },
  {
    question: "What is IPO GMP?",
    answer: "Grey Market Premium (GMP) is the price at which shares trade unofficially before listing."
  },
  {
    question: "How many lots should I apply for IPO?",
    answer: "It depends on your budget and IPO rules. You can apply for multiple lots in retail quota."
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section data-aos="fade-up" className="  max-w-full mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h2>
      <p className="text-gray-600 mb-8">Find answers to common questions that come in your mind related to IPO.</p>
      <div className="rounded-lg space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className=" rounded-lg shadow-sm">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-4 py-4 bg-white hover:bg-gray-50 transition text-left"
            >
              <span className="font-medium text-gray-800">{item.question}</span>
              <span className="text-gray-500">{activeIndex === index ? <FaMinus /> : <FaPlus />}</span>
            </button>
            {activeIndex === index && (
              <div className="px-5 pb-4 text-sm text-gray-700">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
