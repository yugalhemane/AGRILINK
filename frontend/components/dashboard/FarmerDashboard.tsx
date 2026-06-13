'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import StatsCards from './StatsCards';
import ListingForm from './ListingForm';
import ListingsGrid from './ListingsGrid';
import MessagesPanel from './MessagesPanel';
import NotificationsPanel from './NotificationsPanel';
import ProfileSettings from './ProfileSettings';
import QualityAssurance from './QualityAssurance';
import PaymentsPanel from './PaymentsPanel';
import LogisticsPanel from './LogisticsPanel';
import MarketRates from './MarketRates';
import CropDoctor from './modules/CropDoctor';
import FarmingAssistant from './modules/FarmingAssistant';
import SoilAdvisor from './modules/SoilAdvisor';
import MarketIntel from './modules/MarketIntel';
import OrganicAcademy from './modules/OrganicAcademy';
import FieldCalculator from './modules/FieldCalculator';
import ExpertConsultation from './modules/ExpertConsultation';
import SchemeDiscovery from './modules/SchemeDiscovery';
import VendorMarketplace from './modules/VendorMarketplace';
import FarmerCommunity from './modules/FarmerCommunity';
import MachineryRentals from './modules/MachineryRentals';
import { 
  Sun, 
  Droplets, 
  Sparkles, 
  Camera, 
  TrendingUp, 
  CloudRain, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  Locate
} from 'lucide-react';
import { toast } from 'sonner';

interface FarmerDashboardProps {
  currentPage: string;
  onPageChange?: (page: string) => void;
}

const FarmerDashboard: React.FC<FarmerDashboardProps> = ({ currentPage, onPageChange }) => {
  const { listings, loadListings, listingsLoading } = useApp();
  const { user } = useAuth();
  
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Irrigate Field B', detail: 'Low moisture detected in Root Zone 2', color: '#68dba9', status: 'pending' },
    { id: 2, text: 'Check Wheat for Rust', detail: 'Satellite alert: Potential anomaly detected', color: '#ffb4ab', status: 'pending' },
    { id: 3, text: 'Confirm Fertilizer Delivery', detail: 'Arrival scheduled for 2:00 PM', color: '#c0c1ff', status: 'pending' }
  ]);

  React.useEffect(() => {
    if (currentPage === 'dashboard' || currentPage === 'my-listings') {
      loadListings();
    }
  }, [currentPage]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newStatus = t.status === 'completed' ? 'pending' : 'completed';
        if (newStatus === 'completed') {
          toast.success(`Task "${t.text}" completed!`);
        }
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  const myListings = listings.filter(listing => listing.farmerId === user?.id);
  const activeListings = myListings.filter(listing => listing.status === 'active');
  const soldListings = myListings.filter(listing => listing.status === 'sold');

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
            {/* Header Greeting & Weather Block */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="font-outfit text-3xl font-extrabold text-white mb-2">
                  Welcome back, {user?.name?.split(' ')[0] || 'Farmer'}
                </h2>
                <p className="text-sm text-on-surface-variant font-inter">
                  Your fields are performing <span className="text-[#68dba9] font-bold">12% better</span> than last week.
                </p>
              </div>

              {/* Quick Weather / Telemetry widgets */}
              <div className="flex flex-wrap gap-4">
                <div className="glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-outline-variant/20 hover:border-[#68dba9]/30 transition-all duration-300">
                  <div className="p-2 bg-[#68dba9]/10 rounded-xl">
                    <Sun className="h-5 w-5 text-[#68dba9]" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Current Temp</p>
                    <p className="font-outfit text-lg font-bold text-white leading-tight">24°C</p>
                  </div>
                </div>

                <div className="glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-outline-variant/20 hover:border-[#7dffa2]/30 transition-all duration-300">
                  <div className="p-2 bg-[#7dffa2]/10 rounded-xl">
                    <Droplets className="h-5 w-5 text-[#7dffa2]" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Soil Avg</p>
                    <p className="font-outfit text-lg font-bold text-white leading-tight">68%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Standard Stats Cards */}
            <StatsCards 
              stats={[
                { label: 'Active Listings', value: activeListings.length, color: 'green' },
                { label: 'Total Listings', value: myListings.length, color: 'blue' },
                { label: 'Sold Crops', value: soldListings.length, color: 'amber' },
                { label: 'Total Revenue', value: '₹2,45,000', color: 'purple' },
              ]}
            />

            {/* Bento Grid Command Center */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
              
              {/* Today's Focus Task List */}
              <div className="md:col-span-7 glass-card p-6 rounded-3xl flex flex-col justify-between border border-outline-variant/20">
                <div>
                  <div className="flex items-center justify-between mb-6 border-b border-outline-variant/15 pb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-[#68dba9]" />
                      <h3 className="font-outfit text-lg font-bold text-white">Today's Focus</h3>
                    </div>
                    <span className="bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {tasks.filter(t => t.status === 'pending').length} Actions Required
                    </span>
                  </div>

                  <div className="space-y-3">
                    {tasks.map(task => (
                      <div 
                        key={task.id} 
                        onClick={() => toggleTask(task.id)}
                        className={`flex items-center justify-between p-4 bg-surface-container-low/50 hover:bg-surface-container-low border rounded-2xl cursor-pointer transition-all duration-300 group ${
                          task.status === 'completed' 
                            ? 'border-outline-variant/10 opacity-50' 
                            : 'border-outline-variant/30 hover:border-[#68dba9]/40'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${task.color}15`, color: task.color }}
                          >
                            <Droplets className="h-5 w-5" />
                          </div>
                          <div>
                            <p className={`font-bold text-xs font-inter ${task.status === 'completed' ? 'line-through text-on-surface-variant' : 'text-white'}`}>
                              {task.text}
                            </p>
                            <p className="text-[10px] text-on-surface-variant mt-0.5 leading-normal">
                              {task.detail}
                            </p>
                          </div>
                        </div>
                        <button 
                          type="button"
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                            task.status === 'completed'
                              ? 'bg-surface-container border border-outline-variant/30 text-white'
                              : 'bg-[#68dba9] text-[#003825] group-hover:scale-105'
                          }`}
                        >
                          {task.status === 'completed' ? 'Completed' : 'Resolve'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-outline-variant/15 flex items-center justify-between text-[11px] text-on-surface-variant font-inter">
                  <span>AI telemetry optimizes recommendations hourly</span>
                  <button 
                    onClick={() => toast.info("Refreshing telemetry metrics...")}
                    className="text-[#68dba9] hover:underline"
                  >
                    Sync Hardware
                  </button>
                </div>
              </div>

              {/* Crop Doctor Quick Scan Preview */}
              <div className="md:col-span-5 bg-gradient-to-br from-[#25a475]/10 to-[#10131c]/50 glass-card p-6 rounded-3xl flex flex-col justify-between border border-[#68dba9]/20 group">
                <div>
                  <h3 className="font-outfit text-lg font-bold text-white mb-2">Crop Doctor Vision</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    Instant diagnosis for crop rust, bacterial spots, and nutrient stress using high-precision computer vision scans.
                  </p>
                </div>

                <div 
                  onClick={() => onPageChange?.('crop-doctor')}
                  className="relative h-36 mb-4 rounded-xl border-2 border-dashed border-[#68dba9]/30 hover:border-[#68dba9] flex flex-col items-center justify-center transition-all cursor-pointer bg-surface-container-lowest/30 group-hover:bg-surface-container-low/20 overflow-hidden"
                >
                  <Camera className="h-8 w-8 text-[#68dba9] mb-2 animate-pulse" />
                  <span className="text-xs font-bold text-[#68dba9]">Initiate Leaf Scan</span>
                  <p className="text-[9px] text-on-surface-variant mt-1">Accepts PNG, JPG (Max 5MB)</p>
                </div>

                <button 
                  onClick={() => onPageChange?.('crop-doctor')}
                  className="w-full h-11 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-outfit font-bold rounded-xl shadow-md flex items-center justify-center gap-2 text-xs transition-opacity hover:opacity-95"
                >
                  Launch Diagnostic Scanner <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Soil Telemetry Block */}
              <div className="md:col-span-4 glass-card p-6 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Droplets className="h-5 w-5 text-[#c0c1ff]" />
                    <h3 className="font-outfit text-base font-bold text-white">Soil Advisor Analytics</h3>
                  </div>

                  <div className="space-y-4 font-inter text-xs">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] uppercase font-bold text-on-surface-variant">
                        <span>Moisture Zone</span>
                        <span className="text-white">42% (Low)</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 w-[42%] rounded-full"></div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] uppercase font-bold text-on-surface-variant">
                        <span>Nitrogen (N)</span>
                        <span className="text-[#68dba9] font-bold">Optimal</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-[#68dba9] w-[85%] rounded-full"></div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] uppercase font-bold text-on-surface-variant">
                        <span>Potassium (K)</span>
                        <span className="text-[#68dba9] font-bold">Optimal</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-[#68dba9] w-[72%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => onPageChange?.('soil-advisor')}
                  className="mt-6 p-3 bg-[#c0c1ff]/5 border border-[#c0c1ff]/10 rounded-xl cursor-pointer hover:bg-[#c0c1ff]/10 transition-all text-[10px] text-on-surface-variant leading-relaxed"
                >
                  <span className="font-bold text-[#c0c1ff] block mb-1">Agronomic Insights</span>
                  Moisture trigger registered. Schedule potassic irrigation cycle in Field C prior to upcoming Tuesday showers.
                </div>
              </div>

              {/* Market Intelligence mini ticker */}
              <div className="md:col-span-4 glass-card p-6 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <TrendingUp className="h-5 w-5 text-[#68dba9]" />
                    <h3 className="font-outfit text-base font-bold text-white">Mandi Spot Index</h3>
                  </div>

                  <div className="space-y-3 font-inter text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low/30 border border-outline-variant/10">
                      <div className="flex items-center gap-2">
                        <span className="text-base">🌾</span>
                        <div>
                          <p className="font-bold text-white">Wheat Futures</p>
                          <p className="text-[9px] text-on-surface-variant">Standard Grade-A</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">₹2,420 / q</p>
                        <p className="text-[10px] text-[#68dba9] font-semibold">+2.4%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low/30 border border-outline-variant/10">
                      <div className="flex items-center gap-2">
                        <span className="text-base">🌱</span>
                        <div>
                          <p className="font-bold text-white">Soybean Spot</p>
                          <p className="text-[9px] text-on-surface-variant">Indore Mandi Index</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">₹4,850 / q</p>
                        <p className="text-[10px] text-red-400 font-semibold">-0.8%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => onPageChange?.('market-intelligence')}
                  className="w-full mt-6 py-2.5 text-xs text-[#68dba9] font-outfit font-bold border border-[#68dba9]/20 rounded-xl hover:bg-[#68dba9]/5 transition-colors"
                >
                  Analyze Mandi Trends
                </button>
              </div>

              {/* Hyper-Local Weather Outlook */}
              <div className="md:col-span-4 glass-card p-6 rounded-3xl border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <CloudRain className="h-5 w-5 text-on-surface-variant" />
                    <h3 className="font-outfit text-base font-bold text-white">Hyperlocal Outlook</h3>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4 font-inter text-xs">
                    <div className="text-center p-2.5 bg-surface-container-low/40 rounded-xl border border-outline-variant/10">
                      <p className="text-[9px] text-on-surface-variant mb-1.5 font-bold">Mon</p>
                      <Sun className="h-5 w-5 text-[#68dba9] mx-auto mb-1.5" />
                      <p className="font-bold text-white">26°C</p>
                    </div>
                    <div className="text-center p-2.5 bg-[#68dba9]/10 rounded-xl border border-[#68dba9]/20">
                      <p className="text-[9px] text-[#68dba9] mb-1.5 font-bold">Tue</p>
                      <CloudRain className="h-5 w-5 text-[#68dba9] mx-auto mb-1.5" />
                      <p className="font-bold text-white">22°C</p>
                    </div>
                    <div className="text-center p-2.5 bg-surface-container-low/40 rounded-xl border border-outline-variant/10">
                      <p className="text-[9px] text-on-surface-variant mb-1.5 font-bold">Wed</p>
                      <Sun className="h-5 w-5 text-on-surface-variant/60 mx-auto mb-1.5" />
                      <p className="font-bold text-white">24°C</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-surface-container-high/30 rounded-xl border border-outline-variant/10 text-[9px] text-on-surface-variant leading-relaxed">
                  <span className="font-bold text-[#68dba9] uppercase block mb-0.5">Weather Impact</span>
                  Tuesday rain (12mm) is optimal for nitrogen dissolution. Suspend spraying operations from Monday evening.
                </div>
              </div>

              {/* Listings, Market Rates & Message details below */}
              <div className="md:col-span-8 space-y-6">
                <ListingsGrid listings={myListings.slice(0, 4)} title="Recent Listings" />
                <MarketRates />
              </div>
              <div className="md:col-span-4 space-y-6">
                <MessagesPanel />
                <NotificationsPanel />
              </div>

            </div>
          </div>
        );
      
      case 'crop-doctor':
        return <CropDoctor />;
      
      case 'farming-assistant':
        return <FarmingAssistant />;
      
      case 'soil-advisor':
        return <SoilAdvisor />;
      
      case 'market-intelligence':
        return <MarketIntel />;
      
      case 'organic-academy':
        return <OrganicAcademy />;
      
      case 'field-calculator':
        return <FieldCalculator />;
      
      case 'expert-consultation':
        return <ExpertConsultation />;
      
      case 'scheme-discovery':
        return <SchemeDiscovery />;
      
      case 'vendor-marketplace':
        return <VendorMarketplace />;
      
      case 'farmer-community':
        return <FarmerCommunity />;
      
      case 'machinery-rentals':
        return <MachineryRentals />;
      
      case 'my-listings':
        return <ListingsGrid listings={myListings} title="My Listings" showActions />;
      
      case 'create-listing':
        return <ListingForm />;
      
      case 'quality-assurance':
        return <QualityAssurance />;
      
      case 'payments':
        return <PaymentsPanel />;
      
      case 'logistics':
        return <LogisticsPanel />;
      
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

export default FarmerDashboard;