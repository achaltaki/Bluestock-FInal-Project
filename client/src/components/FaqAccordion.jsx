import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What is an IPO?",
    answer:
      "IPO (Initial Public Offering) is the first time a company issues its shares to the public. As investors, we can subscribe to such shares, which later get listed on the stock exchange."
  },
  {
    question: "How to invest in an IPO?",
    answer:
      "You can invest in an IPO via your trading/brokerage account using UPI or ASBA-enabled bank account during the IPO window."
  },
  {
    question: "What is the benefit of an IPO?",
    answer:
      "IPO investment can yield strong listing gains, diversification opportunities, and a chance to invest early in promising businesses."
  },
  {
    question: "What are the disadvantages of an IPO?",
    answer:
      "IPO investments may be overvalued, lack historical performance, and can be highly volatile post-listing."
  },
  {
    question: "What is the difference between book building issue and fixed price issue?",
    answer:
      "In a book building issue, price is discovered via investor bids. In a fixed price issue, the company predetermines the share price."
  },
  {
    question: "Is it mandatory to have a PAN number to apply in an IPO?",
    answer:
      "Yes, having a valid PAN number is mandatory to apply for an IPO in India."
  },
  {
    question: "Where do I get an IPO application form?",
    answer:
      "You can apply via your broker’s platform or download the form from the exchange or bank’s ASBA portal."
  },
  {
    question: "How one can apply in IPOs online?",
    answer:
      "Log into your broker account, go to the IPO section, select IPO, enter bid, and approve UPI mandate."
  },
  {
    question: "How one can apply in IPOs offline?",
    answer:
      "You can fill out a physical ASBA form and submit it at your bank branch with necessary details."
  },
  {
    question: "Can a minor apply in an IPO?",
    answer:
      "Yes, a minor can apply using their Demat account with the help of a guardian’s bank and PAN details."
  },
  {
    question: "What is the procedure to withdraw from an IPO?",
    answer:
      "You can cancel/withdraw your IPO bid before the end of the bidding window via your broker's platform."
  },
  {
    question: "How is IPO return calculated?",
    answer:
      "IPO return = (Current Market Price - Issue Price) / Issue Price × 100."
  },
  {
    question: "Can one apply for an IPO from a sweep-in/out auto bank account?",
    answer:
      "Yes, but make sure sufficient funds are maintained during UPI mandate or ASBA blocking."
  },
  {
    question: "What is the minimum and maximum investment one can do in IPO?",
    answer:
      "The minimum is usually one lot (~₹15k). Maximum is ₹2 lakh for retail investors in most IPOs."
  }
];

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div data-aos="fade-up" className=" font-poppins mx-auto p-6 bg-[#f9f9ff] rounded-xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className=" bg-white border-b border-gray-200 py-4 p-5 rounded-lg cursor-pointer transition"
        >
          <div
            onClick={() => toggle(index)}
            className="flex justify-between items-center text-gray-800"
          >
            <h3 className="text-base font-medium">{faq.question}</h3>
            <div className="text-blue-600">
              {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
            </div>
          </div>
          {openIndex === index && (
            <p className="mt-3 text-sm text-gray-600">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default FaqAccordion;
