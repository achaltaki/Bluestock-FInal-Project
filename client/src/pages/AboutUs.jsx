import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
const faqs = [
  {
    question: "What is Bluestock?",
    answer: "Bluestock is a mobile app for stock market learning, analytics, and community building."
  },
  {
    question: "What platforms does Bluestock support?",
    answer: "Bluestock supports Android, iOS, and web platforms."
  },
  {
    question: "Is there educational content on the app?",
    answer: "Yes, Bluestock includes tutorials, articles, and market analysis for learners of all levels."
  },
  {
    question: "Is Bluestock free to use?",
    answer: "Bluestock has both free and premium features to cater to all users."
  },
  {
    question: "How can I get technical support for the app?",
    answer: "You can contact us via hello@bluestock.in or use the in-app support chat."
  }
];

const FAQItem = ({ faq, index, openIndex, setOpenIndex }) => {
  const isOpen = index === openIndex;

  return (
    <div data-aos="fade-up"
      className="bg-white rounded-md shadow p-4 cursor-pointer border mb-4"
      onClick={() => setOpenIndex(isOpen ? null : index)}
    >
      <div className="flex justify-between items-center">
        <h4 className="text-md font-semibold">{faq.question}</h4>
        <span className="text-xl">{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && <p className="mt-2 text-gray-600">{faq.answer}</p>}
    </div>
  );
};

const AboutUs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section data-aos="fade-up" className="bg-white px-6 md:px-20 py-20 font-poppins ">
      {/* Main Heading */}
      <Breadcrumb paths={[{ label: "About us" }
    ]} /> 
      <div className="mb-10 ">
        <h1 className="text-2xl  font-semibold text-gray-900 mb-4">
          Bluestock is mobile app for stock market learning, <br/>analytics & club
        </h1><br/>
        <p className="text-gray-600 max-w-2xl ">
          We are passionate about helping you succeed in the stock market by providing cutting-edge tools and a supportive community of traders.<br/>
          Join us on this journey, and let’s make your stock trading experience better.
        </p>
      </div>

      {/* Stats Section */}
      <div data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 ">
        <div className="bg-blue-500 text-white rounded-lg p-8 shadow hover:scale-105 transition">
          <p className="text-3xl font-bold mb-2">5 Thousand</p>
          <p className="text-sm uppercase tracking-wide">Customers</p>
        </div>
        <div className="bg-blue-500 text-white rounded-lg p-8 shadow hover:scale-105 transition">
          <p className="text-3xl font-bold mb-2">20+</p>
          <p className="text-sm uppercase tracking-wide">Team Members</p>
        </div>
        <div className="bg-blue-500 text-white rounded-lg p-8 shadow hover:scale-105 transition">
          <p className="text-3xl font-bold mb-2">4.9 ⭐</p>
          <p className="text-sm uppercase tracking-wide">Rating</p>
        </div>
      </div>

      {/* News Section */}
      <div data-aos="fade-up" className="mt-20">
        <h2 className="text-sm text-center  font-bold text-gray-500 font-sans mb-6">T R A D E R S  <span className='px-5'> T A L K</span></h2>
        <h3 className="text-3xl md:text-4xl font-arial font-bold text-center  text-black mb-10">Recent News</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 border rounded-md shadow">
            <h4 className="text-red-500 font-semibold text-center text-xl mb-2">Business Standard</h4>
            <p className="text-gray-700 text-sm py-2">
              Rs 20 trillion & rising: AUM of active equity mutual funds surges
            </p>
          </div>
          <div className="bg-gray-50 p-6 border rounded-md shadow">
            <h4 className="text-black text-center font-medium text-2xl font-semibold mb-2">📰 Medium</h4>
            <p className="text-gray-700 text-sm">
              Bluestock is a mobile app for stock market learning, analytics, and club. Supportive Community of Traders.
            </p>
          </div>
          <div className="bg-gray-50 p-6 border rounded-md shadow">
            <h4 className="text-blue-500 text-xl font-semibold mb-2"><span className='px-5 text-red-500'>BW</span> BUSINESSWORLD</h4>
            <p className="text-gray-700 text-sm">
              Mutual Funds Experience Fourfold Surge in NFO Collections, Reaching Rs 22,000 Cr in Q2
            </p>
          </div>
        </div>
      </div>

      {/* Join Us CTA */}
      <div data-aos="fade-up" className="bg-blue-500 text-white p-10 rounded-2xl mt-20 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-4">Want to join us ?</h3>
        <p className="mb-2">
          We're taking complicated stuff and making it super simple. Our teams are full of smart and savvy folks working on challenging tasks.
        </p>
        <p className="mb-6">
          And we’re always looking for customer-obsessed people. Think you’re customer-focused enough? Write to us at <a href="mailto:hello@bluestock.in" className="underline">hello@bluestock.in</a>.
        </p>
        <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-md hover:bg-gray-100 transition">
          APPLY NOW
        </button>
      </div>

      {/* FAQ Section */}
      <div data-aos="fade-up" className="mt-20 max-w-3xl mx-auto text-left">
        <h2 className="text-3xl font-bold text-black text-center mb-10">FREQUENTLY ASKED QUESTIONS</h2>
        {faqs.map((faq, index) => (
          <FAQItem key={index} index={index} faq={faq} openIndex={openIndex} setOpenIndex={setOpenIndex} />
        ))}
      </div>
    </section>
  );
};

export default AboutUs;
