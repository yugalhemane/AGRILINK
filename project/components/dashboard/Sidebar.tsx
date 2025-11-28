'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Package, 
  Store, 
  MessageSquare, 
  Settings, 
  Users,
  BarChart3,
  Sprout,
  LogOut,
  Bell,
  Shield,
  CreditCard,
  Truck,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const getMenuItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'messages', label: 'Messages', icon: MessageSquare },
      { id: 'profile', label: 'Profile', icon: Settings },
    ];

    switch (user?.role) {
      case 'farmer':
        return [
          ...baseItems.slice(0, 1),
          { id: 'my-listings', label: 'My Listings', icon: Package },
          { id: 'create-listing', label: 'Add Listing', icon: Store },
          { id: 'quality-assurance', label: 'Quality Check', icon: Shield },
          { id: 'payments', label: 'Payments', icon: CreditCard },
          { id: 'logistics', label: 'Logistics', icon: Truck },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          ...baseItems.slice(1),
        ];
      
      case 'dealer':
        return [
          ...baseItems.slice(0, 1),
          { id: 'marketplace', label: 'Marketplace', icon: Store },
          { id: 'my-bids', label: 'My Bids', icon: Package },
          { id: 'payments', label: 'Payments', icon: CreditCard },
          { id: 'logistics', label: 'Logistics', icon: Truck },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          ...baseItems.slice(1),
        ];
      
      case 'admin':
        return [
          ...baseItems.slice(0, 1),
          { id: 'users', label: 'Users', icon: Users },
          { id: 'listings', label: 'All Listings', icon: Package },
          { id: 'quality-assurance', label: 'Quality Checks', icon: Shield },
          { id: 'payments', label: 'Payments', icon: CreditCard },
          { id: 'logistics', label: 'Logistics', icon: Truck },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          ...baseItems.slice(1),
        ];
      
      default:
        return baseItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="lg:hidden fixed top-4 left-4 z-50 bg-white shadow-md"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Sprout className="h-8 w-8 text-green-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">AgriLink</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-1 capitalize">{user?.role} Dashboard</p>
        </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant={currentPage === item.id ? "default" : "ghost"}
            className={`w-full justify-start ${
              currentPage === item.id 
                ? 'bg-green-600 text-white' 
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
            }`}
            onClick={() => onPageChange(item.id)}
          >
            <item.icon className="mr-3 h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="mb-3 p-3 bg-gray-50 rounded-lg">
          <p className="font-medium text-sm text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.phone}</p>
          {user?.verified && (
            <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
              Verified
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={logout}
        >
          <LogOut className="mr-3 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
    </>
  );
};

export default Sidebar;