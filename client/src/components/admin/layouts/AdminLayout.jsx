import React, { useState } from 'react';
import AdminHeader from './AdminHeader';
import AdminSidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar isCollapsed={isCollapsed} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <AdminHeader toggleSidebar={() => setIsCollapsed(!isCollapsed)} />
        <main className="p-6  flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
