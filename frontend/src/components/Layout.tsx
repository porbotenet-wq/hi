import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, HardHat, FileText } from 'lucide-react';

const Layout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">Construction Ctrl</h1>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 p-2 rounded hover:bg-gray-50">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/contractors" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 p-2 rounded hover:bg-gray-50">
            <HardHat size={20} />
            <span>Contractors</span>
          </Link>
           <Link to="/reports" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 p-2 rounded hover:bg-gray-50">
            <FileText size={20} />
            <span>Reports</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
