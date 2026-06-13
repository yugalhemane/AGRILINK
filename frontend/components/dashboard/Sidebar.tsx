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
  X,
  Bot,
  FlaskConical,
  LineChart,
  GraduationCap,
  Stethoscope,
  Map,
  FileCheck,
  ShoppingBag
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange, isOpen, onClose }) => {
  const { user, logout } = useAuth();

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
          { id: 'crop-doctor', label: 'Crop Doctor', icon: Stethoscope },
          { id: 'farming-assistant', label: 'Farming Assistant', icon: Bot },
          { id: 'soil-advisor', label: 'Soil Advisor', icon: FlaskConical },
          { id: 'market-intelligence', label: 'Market Intel', icon: LineChart },
          { id: 'organic-academy', label: 'Learning Academy', icon: GraduationCap },
          { id: 'field-calculator', label: 'Field Calculator', icon: Map },
          { id: 'expert-consultation', label: 'Expert Consult', icon: Users },
          { id: 'scheme-discovery', label: 'Scheme Discovery', icon: FileCheck },
          { id: 'vendor-marketplace', label: 'Vendor Market', icon: ShoppingBag },
          { id: 'farmer-community', label: 'Community', icon: Users },
          { id: 'machinery-rentals', label: 'Machinery Rental', icon: Truck },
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
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-surface/90 backdrop-blur-2xl border-r border-outline-variant/30 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-outline-variant/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Sprout className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold font-display text-primary tracking-tight">AgriLink</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-xs text-on-surface-variant mt-1.5 uppercase font-semibold tracking-wider font-display">{user?.role} OS</p>
        </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto scrollbar-none">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={`w-full justify-start h-10 px-4 rounded-xl transition-all ${
              currentPage === item.id 
                ? 'bg-primary/10 text-primary border-l-4 border-primary font-bold' 
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
            onClick={() => onPageChange(item.id)}
          >
            <item.icon className={`mr-3 h-4 w-4 ${currentPage === item.id ? 'text-primary' : 'text-on-surface-variant'}`} />
            <span className="font-label-md text-label-md">{item.label}</span>
          </Button>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-outline-variant/30 space-y-3">
        <div className="p-3 bg-surface-container-low/50 border border-outline-variant/20 rounded-xl">
          <p className="font-medium text-sm text-on-surface">{user?.name}</p>
          <p className="text-xs text-on-surface-variant mt-0.5">{user?.email || user?.phone}</p>
          {user?.verified && (
            <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase bg-primary/20 text-primary rounded-md">
              Verified
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl h-10"
          onClick={logout}
        >
          <LogOut className="mr-3 h-4 w-4" />
          <span className="font-label-md text-label-md">Logout</span>
        </Button>
      </div>
    </div>
    </>
  );
};

export default Sidebar;