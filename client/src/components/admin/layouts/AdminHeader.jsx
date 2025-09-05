import React ,{useContext} from 'react';
import { Bell ,Search} from 'lucide-react';
import { AuthContext } from '../../../pages/login/AuthContext';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminHeader = () => {
  const [admin, setAdmin] = useState({ name: '', avatar: '' });
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

const handleLogout = () => {
  logout();
  localStorage.clear();
  sessionStorage.clear();
  localStorage.removeItem('user'); // or any token/local data
  navigate('/signin'); // redirect to login page
};

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setAdmin({
        name: storedUser.name,
        avatar: storedUser.avatar || 'https://i.pravatar.cc/40?img=12',
      });
    }
  }, []);

  return (
    <header className="w-full relative flex items-center px-6 py-4 bg-white shadow-sm border-b">
      {/* Centered Search Bar */}
      <div className="absolute left-1/3 transform -translate-x-1/2 w-full max-w-sm hidden md:block">
        <div className="relative">
          <span className="absolute inset-y-0 left-4 flex items-center text-[#C0C6D1] text-base">
            <Search className=''/>
          </span>
          <input
            type="text"
            placeholder="Search"
            className="w-full h-10 pl-11 pr-4 rounded-lg border border-[#E5EAF2] bg-white text-sm text-[#3C3F51] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-blue-200 shadow-sm"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="ml-auto flex items-center space-x-4 relative">
        {/* Notification */}
        <div className="relative">
          <Bell className="text-gray-600 hover:text-blue-600 cursor-pointer" size={22} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
        </div>

        {/* Admin Info */}
        <div
          className="flex items-center space-x-2 cursor-pointer relative"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <span className="text-sm text-gray-700 hidden sm:inline">Hi,</span>
          <span className="font-medium text-gray-800 hidden sm:inline">{admin.name}</span>
          <img
            src={admin.avatar}
            alt="Admin Avatar"
            className="w-9 h-9 rounded-full object-cover border"
          />

          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute right-0 top-12 bg-white border rounded-md shadow-md z-10 w-40">
              <ul className="text-sm text-gray-700">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer"  onClick={handleLogout}>Logout</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
