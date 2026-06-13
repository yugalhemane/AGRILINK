'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Search, MapPin, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { user } = useAuth();

  return (
    <header className="bg-surface/85 backdrop-blur-xl border-b border-outline-variant/30 px-4 sm:px-6 py-3.5 shrink-0 z-40">
      <div className="flex items-center justify-between gap-4">
        {/* Left Welcome Title */}
        <div className="flex items-center space-x-2.5 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0 h-9 w-9 text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
            onClick={onMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-base sm:text-lg font-bold font-display text-on-surface truncate">
            Welcome back, <span className="text-primary">{user?.name?.split(' ')[0]}</span>!
          </h1>
        </div>

        {/* Right Info Indicators */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant h-3.5 w-3.5" />
            <Input
              placeholder="Search platform..."
              className="pl-9 h-9 w-44 lg:w-60 text-xs bg-surface-container-low border border-outline-variant/30 focus:border-primary/50 text-on-surface rounded-xl focus:ring-0"
            />
          </div>

          {/* Location Badge */}
          {user?.location && (
            <div className="flex items-center text-xs text-on-surface-variant bg-surface-container-low/50 border border-outline-variant/20 px-3 py-1.5 rounded-xl">
              <MapPin className="h-3.5 w-3.5 text-primary mr-1 shrink-0" />
              <span className="truncate max-w-[100px] font-semibold">
                {user.location.split(',')[0]}
              </span>
            </div>
          )}

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative h-9 w-9 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-xl">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;