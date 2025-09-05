import React, { useState, useEffect, useContext ,useRef} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo/logo.png';
import { AuthContext } from '../pages/login/AuthContext';
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import Avatar from './Avatar';
import UserMenu from '../pages/login/UserMenu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { user,logout } = useContext(AuthContext);

  const navigate = useNavigate();

  // useEffect(() => {
  //   const storedUser = JSON.parse(localStorage.getItem('user'));
  //   if (storedUser) setUser(storedUser);
  // }, []);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    localStorage.removeItem('user');
    logout();
    setUser(null);
    navigate('/signin');
  };

  return (
    <header className="font-poppins bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Bluestock Logo" className="h-7 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm text-blue-900 font-bold">
          <Link to="/ipo" className="hover:text-blue-600">IPO</Link>
          <Link to="/community" className="hover:text-blue-600">COMMUNITY</Link>
          <Link to="/products" className="hover:text-blue-600">PRODUCTS</Link>
          <Link to="/careers" className="hover:text-blue-600">CAREERS</Link>
          <Link to="/brokers" className="hover:text-blue-600">BROKERS</Link>
          <Link to="/news" className="flex items-center hover:text-blue-600">
            LIVE NEWS
            <span className="ml-1 text-xs bg-blue-500 text-white px-1.5 py-0.5 rounded-full">NEW</span>
          </Link>
          <div className="relative group"><div className='flex'>
  <span className="hover:text-blue-600 cursor-pointer font-bold text-sm">
    ABOUT US        
  </span>
  <ChevronDownIcon className="ml-1 h-4 w-4" /></div>
  {/* Dropdown on hover */}
  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <Link
      to="/aboutus"
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      About Us
    </Link>
    <Link
      to="/contactus"
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      Contact Us
    </Link>
    <Link
      to="/investors"
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      Shark Investors
    </Link>
  </div>

</div>

        </nav>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center space-x-4 relative">
          {user ? (
           <UserMenu/>) : (
            <>
              <Link to="/signin" className="text-sm text-gray-700 hover:text-blue-600">Sign In</Link>
              <Link to="/signup" className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-2xl hover:bg-blue-700">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-gray-800 hover:text-blue-600 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"
              viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
          <div className="fixed top-0 left-0 w-full h-[60vh] bg-white z-50 shadow-md flex flex-col px-6 pt-6 pb-8 transition-all duration-300 ease-in-out rounded-b-3xl overflow-y-auto">   {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Bluestock Logo" className="h-6 w-auto" />
          </div>

          {/* Close Button */}
         {/* Close Button */}
<button
  onClick={() => setIsMobileMenuOpen(false)}
  className="absolute top-4 right-4 text-gray-600 hover:text-black text-3xl"
>
  &times;
</button>

<nav className="mt-10 flex flex-col gap-5 text-lg text-gray-800">
  <Link to="/ipo" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">IPO</Link>
  <Link to="/community" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">COMMUNITY</Link>
  <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">PRODUCTS</Link>
  <Link to="/careers" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">CAREERS</Link>
  <Link to="/brokers" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">BROKERS</Link>
  <Link to="/news" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center hover:text-blue-600">
    LIVE NEWS
    <span className="ml-1 text-xs bg-blue-500 text-white px-1.5 py-0.5 rounded-full">NEW</span>
  </Link>
  <div className="relative group"><div className='flex'>
  <span className="hover:text-blue-600 cursor-pointer ">
    ABOUT US        
  </span>
  <ChevronDownIcon className="ml-1 h-4 w-4" /></div>
  {/* Dropdown on hover */}
  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <Link
      to="/aboutus"
      onClick={() => setIsMobileMenuOpen(false)}
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      About Us
    </Link>
    <Link
      to="/contactus"
      onClick={() => setIsMobileMenuOpen(false)}
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      Contact Us
    </Link>
    <Link
      to="/investors"
      onClick={() => setIsMobileMenuOpen(false)}
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
    >
      Shark Investors
    </Link>
  </div></div>

</nav>


{/* Auth Buttons */}
<div className="mt-auto pt-10">
  <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm text-blue-600 text-center mb-4">
    Sign In
  </Link>
  <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="w-full block text-center bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700">
    Sign Up
  </Link>
</div>

        </div>
      )}
    </header>
  );
};

export default Header;
