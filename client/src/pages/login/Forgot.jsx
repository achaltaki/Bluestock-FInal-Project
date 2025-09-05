import React from 'react';
import logo from '../../assets/logos/logo.png';
import { Link } from 'react-router-dom';

const Forgot = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="Bluestock Logo" className="h-8 mb-1" />
          <h1 className="text-2xl font-bold text-gray-800">BLUESTOCK</h1>
        </div>

        <h2 className="text-center text-lg font-semibold mb-4 text-gray-700">Forgot Password?</h2>

        <p className="text-sm text-gray-600 text-center mb-6">
          Enter your email address to get the password reset link.
        </p>

        <form>
          <div className="mb-4">
            <label className="block text-sm text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
              placeholder="you@example.com"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Password Reset
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/signin" className="text-sm text-blue-600 hover:underline">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Forgot;
