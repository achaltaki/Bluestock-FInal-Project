import React, { useState, useRef, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from './AuthContext';

const UserMenu = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const { user, logout } = useContext(AuthContext);

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get the first letter for fallback
  const firstLetter = user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="relative" ref={menuRef}>
      {/* User avatar/logo button */}
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 focus:outline-none">
        {user?.photo ? (
          <img
            src={user.photo}
            alt="User"
            className="w-8 h-8 rounded-full cursor-pointer"
          />
        ) : (
          <div
            className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer select-none"
            style={{ userSelect: 'none', fontWeight: 'bold', fontSize: '1.2rem' }}
          >
            {firstLetter}
          </div>
        )}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-50">
          <ul className="py-2 text-sm text-gray-700">
          <li className='text-center py-3 font-bold'>
            Hi, {user.name}
            </li>
            <li>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
            </li>
            <li>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">Settings</button>
            </li>
            <li>
              <button
                onClick={logout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
