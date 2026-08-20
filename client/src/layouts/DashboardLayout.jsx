import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, UserCheck, Kanban, ShoppingBag, 
  Receipt, LifeBuoy, Bell, Search, LogOut, Sun, Moon, Briefcase, UserCog
} from 'lucide-react';
import { SearchModal } from '../components/SearchModal';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Customers', path: '/customers', icon: Users },
    { label: 'Leads', path: '/leads', icon: UserCheck },
    { label: 'Sales Pipeline', path: '/pipeline', icon: Kanban },
    { label: 'Employees', path: '/employees', icon: UserCog },
    { label: 'Products', path: '/products', icon: ShoppingBag },
    { label: 'Invoices', path: '/invoices', icon: Receipt },
    { label: 'Support Tickets', path: '/tickets', icon: LifeBuoy },
    { label: 'Notifications', path: '/notifications', icon: Bell },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between min-h-screen sticky top-0">
      <div>
        {/* Brand Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 space-x-3">
          <div className="bg-sky-600 text-white p-2 rounded-lg font-bold shadow-lg shadow-sky-600/30">
            <Briefcase size={20} />
          </div>
          <div>
            <h1 className="font-bold text-slate-100 text-base leading-tight">ApexCRM</h1>
            <p className="text-xs text-slate-400">Enterprise Suite v1.0</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full bg-sky-700 flex items-center justify-center font-bold text-white text-sm">
            AD
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Admin User</p>
            <p className="text-xs text-slate-400">Super Admin</p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-200 p-1">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
};

const Header = ({ onOpenSearch }) => {
  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Triggerable Global Search Bar */}
      <button 
        onClick={onOpenSearch}
        className="relative w-96 flex items-center bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-400 hover:border-slate-700 transition cursor-text"
      >
        <Search className="mr-2.5 text-slate-400" size={18} />
        <span>Global Search (Customers, Leads, Invoices)...</span>
      </button>

      {/* Header Actions */}
      <div className="flex items-center space-x-4">
        <Link to="/notifications" className="relative p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full animate-ping"></span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full"></span>
        </Link>
      </div>
    </header>
  );
};

export const DashboardLayout = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header onOpenSearch={() => setIsSearchOpen(true)} />
        <main className="p-8 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};
