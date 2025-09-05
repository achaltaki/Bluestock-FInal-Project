import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiSettings } from 'react-icons/fi';
import { BsCardChecklist, BsGraphUp } from 'react-icons/bs';
import { RiDashboardLine } from 'react-icons/ri';
import { TbApi } from 'react-icons/tb';
import { FaRegUserCircle } from 'react-icons/fa';
import { MdOutlineHelpOutline } from 'react-icons/md';
import logo from '../../../assets/logos/logo.png';

const navItems = [
  {
    title: 'MENU',
    links: [
      { to: '/admin/dashboard', icon: <RiDashboardLine />, label: 'Dashboard' },
      { to: '/admin/manage-ipo', icon: <BsGraphUp />, label: 'Manage IPO' },
      { to: '/admin/ipo-subscription', icon: <BsCardChecklist />, label: 'IPO Subscription' },
      { to: '/admin/ipo-allotment', icon: <BsCardChecklist />, label: 'IPO Allotment' },
    ],
  },
  {
    title: 'OTHERS',
    links: [
      { to: '/admin/settings', icon: <FiSettings />, label: 'Settings' },
      { to: '/admin/api-manager', icon: <TbApi />, label: 'API Manager' },
      { to: '/admin/accounts', icon: <FaRegUserCircle />, label: 'Accounts' },
      { to: '/admin/help', icon: <MdOutlineHelpOutline />, label: 'Help' },
    ],
  },
];

const AdminSidebar = () => {
  return (
    <div
      className={`
        bg-[#f5f7fa] p-4 text-sm font-medium text-gray-700 border-r min-h-screen
        transition-all duration-300 w-16 md:w-64
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-6 justify-center md:justify-start transition-all duration-300">
        <img src={logo} alt="Bluestock Logo" className="h-6" />
        {/* Optional: show logo text on desktop */}
        <span className="hidden md:inline font-bold text-2xl py-3">Bluestock</span>
      </div>

      {/* Navigation */}
      {navItems.map((section) => (
        <div key={section.title} className="mb-6">
          <h4 className="text-xs text-gray-400 mb-2 uppercase hidden md:block">
            {section.title}
          </h4>
          <div className="flex flex-col gap-1">
            {section.links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 rounded-md transition ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-sm font-semibold'
                      : 'hover:bg-white/60 text-gray-600'
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span className="ml-3 hidden md:inline whitespace-nowrap">
                  {item.label}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminSidebar;
