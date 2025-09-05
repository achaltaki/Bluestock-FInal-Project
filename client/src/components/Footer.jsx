import React from 'react';
import logo1 from '../assets/logo/logo.png';
import startup from '../assets/logos/startup.png'
import { Link } from 'react-router-dom'; // Add this import

import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram, FaTelegram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="font-poppins bg-gray-100 text-gray-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-10 text-md">
        {/* Top Section: Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-10">
          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#">Trading View</a></li>
              <li><a href="#">NSE Holidays</a></li>
              <li><a href="#">e-Voting CDSL</a></li>
              <li><a href="#">e-Voting NSDL</a></li>
              <li><a href="#">Market Timings</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Community</a></li>
              <li><a href="#">Blogs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Offerings</h3>
            <ul className="space-y-2">
              <li><a href="#">Compare Broker</a></li>
              <li><a href="#">Fin Calculators</a></li>
              <li><a href="#">IPO</a></li>
              <li><a href="#">All Brokers</a></li>
              <li><a href="#">Products</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Links</h3>
            <ul className="space-y-2">
              <li><a href="#">Smart Investor</a></li>
              <li><a href="#">Mutual Funds</a></li>
              <li><a href="#">Sitemap</a></li>
              <li><a href="#">Indian Indices</a></li>
              <li><a href="#">Bug Bounty Program</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Policy</h3>
            <ul className="space-y-2">
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">Trust & Security</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between gap-6">
          {/* Left Section */}
          <div className="space-y-4 text-sm max-w-xl">
            {/* Social Icons */}
            <div className="flex space-x-3 text-gray-600 text-lg">
                <Link to="https://www.facebook.com/p/Bluestock-Fintech-61558660593255/?locale=hi_IN" aria-label="Facebook">
                  <FaFacebookF />
                </Link>
                <Link to="https://www.linkedin.com/company/bluestock-fintech/posts/?feedView=all" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </Link>
                <Link to="https://x.com/BFintech3366/status/1762856959772946790" aria-label="Twitter">
                  <FaTwitter />
                </Link>
                <Link to="https://www.instagram.com/bluestock.in/?hl=en" aria-label="Instagram">
                  <FaInstagram />
                </Link>
                <Link to="/telegram" aria-label="Telegram">
                  <FaTelegram />
                </Link>
                <Link to="https://www.youtube.com/channel/UC3hTXgcH2T2aSl8bfysl-2A" aria-label="YouTube">
                  <FaYoutube />
                </Link>
              </div>
            {/* Logo and Address */}
            <div className="flex items-center space-x-3 py-5">
              <img src={logo1} alt="Bluestock Logo" className="h-5 w-auto" />
              {/* <span className="font-semibold text-gray-900">BLUESTOCK</span> */}
            </div>
            <p>Pune, Maharashtra<br />MSME Registration No: UDYAM-MH-07-0130801</p>
            <img src={startup} alt="#startupindia" className="h-20 w-auto" />
          </div>

          {/* Disclaimer and Legal */}
          <div className="text-xs text-gray-600 space-y-3 max-w-md">
            <p>
              Investment in securities markets are subject to market risks, read all the related documents carefully before investing as prescribed by SEBI.
            </p>
            <p>
              You can write to <a className="text-blue-600" href="mailto:help@bluestock.in">help@bluestock.in</a> or send tech feedback to <a className="text-blue-600" href="mailto:cp@bluestock.in">cp@bluestock.in</a>.
            </p>
            <p>
              We are not a SEBI-registered research analyst. No stock recommendations. All examples are for educational purposes only.
            </p>
            <p className="italic text-gray-500">
              Made with ❤️ in Pune, Maharashtra
            </p>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 mt-6">
          © Bluestock Fintech. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
