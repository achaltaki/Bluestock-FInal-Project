// src/components/Breadcrumb.jsx
import { Link } from "react-router-dom";
import React from "react";
const Breadcrumb = ({ paths = [] }) => {
  return (
    <div className="text-sm text-gray-500 mb-6 py-5">
      <Link to="/" className="hover:underline text-blue-600">Home</Link>

      {paths.map((item, index) => (
        <span key={index}>
          <span className="mx-2">{'>'}</span>
          {item.to ? (
            <Link to={item.to} className="hover:underline text-blue-600">
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-700 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumb;
