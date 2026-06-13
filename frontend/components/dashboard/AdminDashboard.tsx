'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';
import StatsCards from './StatsCards';
import ListingsGrid from './ListingsGrid';
import UsersPanel from './UsersPanel';
import AnalyticsPanel from './AnalyticsPanel';
import NotificationsPanel from './NotificationsPanel';
import MessagesPanel from './MessagesPanel';
import ProfileSettings from './ProfileSettings';
import QualityAssurance from './QualityAssurance';
import PaymentsPanel from './PaymentsPanel';
import LogisticsPanel from './LogisticsPanel';
import MarketRates from './MarketRates';
import { ShieldAlert, ArrowRight, Activity, Users, Settings, Bell, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface AdminDashboardProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentPage, onPageChange }) => {
  const { listings, loadListings, listingsLoading } = useApp();

  React.useEffect(() => {
    if (currentPage === 'dashboard' || currentPage === 'listings') {
      loadListings();
    }
  }, [currentPage]);

  if (listingsLoading && listings.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68dba9] mx-auto mb-4"></div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-fadeIn pb-16">
            {/* Header Greeting & Sourcing Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-500/10 text-red-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 border border-red-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                    Admin Console Live
                  </span>
                  <span className="text-xs text-on-surface-variant font-inter">• Security Audit Shield Enabled</span>
                </div>
                <h2 className="font-outfit text-3xl font-extrabold text-white">
                  System Administration Console
                </h2>
                <p className="text-sm text-on-surface-variant font-inter mt-1">
                  Manage users, resolve escrow disputes, review quality certifications, and monitor logistics channels.
                </p>
              </div>
              
              <button 
                onClick={() => onPageChange('users')}
                className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-amber-500 text-white font-inter font-bold rounded-xl shadow-lg shadow-red-500/10 hover:opacity-95 transition-all duration-300 flex items-center gap-2 self-start sm:self-auto text-xs"
              >
                Audits Awaiting Approval
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Admin Stats Cards */}
            <StatsCards 
              stats={[
                { label: 'Registered Users', value: 1247, color: 'green' },
                { label: 'Total active lots', value: listings.filter(l => l.status === 'active').length, color: 'blue' },
                { label: 'Completed payouts', value: '₹15.2L', color: 'purple' },
                { label: 'Unresolved Disputes', value: 2, color: 'amber' },
              ]}
            />

            {/* Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-8 min-w-0">
                <ListingsGrid listings={listings.slice(0, 4)} title="Recent Listings Queue" />
                <MarketRates />
              </div>
              
              <div className="lg:col-span-4 space-y-6 min-w-0">
                {/* Critical Security Alerts */}
                <div className="glass-card rounded-3xl p-6 border border-outline-variant/20 bg-surface-container-low/40">
                  <div className="flex items-center gap-2 mb-4 text-red-400">
                    <ShieldAlert className="h-5 w-5 shrink-0" />
                    <h3 className="font-outfit font-bold text-base text-white">System Security Operations</h3>
                  </div>
                  <div className="space-y-4 font-inter text-xs text-on-surface-variant leading-relaxed">
                    <div className="p-3 bg-red-500/5 border border-red-500/20 rounded-xl space-y-1">
                      <span className="font-bold text-red-400 uppercase text-[9px] block">Unverified Facility Bid</span>
                      <p>Suresh Patel requested bid submission on unverified wheat lot #2. Audit block pending.</p>
                      <button 
                        onClick={() => onPageChange('quality-assurance')}
                        className="text-white hover:text-red-400 text-[10px] font-bold mt-1.5 flex items-center gap-0.5 hover:underline"
                      >
                        Launch Inspection <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-1">
                      <span className="font-bold text-amber-400 uppercase text-[9px] block">Transit Delay Alert</span>
                      <p>Cargo SHP-40315 (Omaha to St. Louis) is reporting severe blizzard delays. Alert sent to dealer.</p>
                      <button 
                        onClick={() => onPageChange('logistics')}
                        className="text-white hover:text-amber-400 text-[10px] font-bold mt-1.5 flex items-center gap-0.5 hover:underline"
                      >
                        Review Shipment <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <AnalyticsPanel />
                <NotificationsPanel />
              </div>
            </div>
          </div>
        );
      
      case 'users':
        return <UsersPanel />;
      
      case 'listings':
        return <ListingsGrid listings={listings} title="All Trade Listings Queue" showActions />;
      
      case 'quality-assurance':
        return <QualityAssurance />;
      
      case 'payments':
        return <PaymentsPanel />;
      
      case 'logistics':
        return <LogisticsPanel />;
      
      case 'analytics':
        return <AnalyticsPanel fullView />;
      
      case 'notifications':
        return <NotificationsPanel fullView />;
      
      case 'messages':
        return <MessagesPanel fullView />;
      
      case 'profile':
        return <ProfileSettings />;
      
      default:
        return null;
    }
  };

  return <div className="max-w-7xl mx-auto">{renderPage()}</div>;
};

export default AdminDashboard;