import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, LogOut, Menu, X, Bell, Search, User, Sun, Shield
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products (Catalogue)', path: '/admin/products', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#12133D] text-white border-r border-[#2E3092]/30 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col justify-between
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div>
          {/* Logo Brand Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-[#2E3092]/30 bg-[#0E1033]">
            <Link to="/admin" className="flex items-center gap-2">
              <div className="bg-white p-1 rounded-lg">
                <img 
                  src="/images/logo.png" 
                  alt="MODI LIFESCIENCE" 
                  className="h-7 w-auto object-contain"
                  onError={(e: any) => { e.target.src = '/images/logo.svg'; }}
                />
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white" aria-label="Close sidebar">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation links */}
          <div className="overflow-y-auto p-4 max-h-[calc(100vh-8rem)]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-2">
              Management
            </div>
            <ul className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-xl transition-all ${
                        isActive 
                          ? 'bg-[#2E3092] text-white shadow-md shadow-[#2E3092]/30 font-semibold' 
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center">
                        <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-[#29ABE2]' : 'text-slate-400'}`} />
                        <span>{item.name}</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* User profile & Logout footer */}
        <div className="p-4 border-t border-[#2E3092]/30 bg-[#0E1033]/80">
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#29ABE2]/20 text-[#29ABE2] flex items-center justify-center font-bold text-xs">
                A
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user?.email || 'admin@modilifescience.com'}</p>
                <p className="text-[10px] text-[#39B54A] font-medium">Administrator</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#ED1C24] hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-6 z-10 shadow-xs">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-slate-600 hover:text-slate-900 lg:hidden mr-4 p-1.5 rounded-lg hover:bg-slate-100"
              aria-label="Open Sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:flex relative w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search products, catalogue..."
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/products"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-xs font-semibold text-[#2E3092] hover:text-white px-3 py-1.5 rounded-lg bg-[#EEF0FB] hover:bg-[#2E3092] transition-colors"
            >
              View Live Website ↗
            </Link>
            <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100">
              <Sun className="w-4 h-4" />
            </button>
            <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-[#39B54A] ring-2 ring-white" />
            </button>
            <div className="h-8 w-8 rounded-full bg-[#EEF0FB] text-[#2E3092] flex items-center justify-center font-bold text-xs border border-[#2E3092]/20">
              <Shield className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
