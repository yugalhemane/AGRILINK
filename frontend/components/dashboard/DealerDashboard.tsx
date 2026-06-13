'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import StatsCards from './StatsCards';
import Marketplace from './Marketplace';
import MessagesPanel from './MessagesPanel';
import NotificationsPanel from './NotificationsPanel';
import ProfileSettings from './ProfileSettings';
import BidsPanel from './BidsPanel';
import PaymentsPanel from './PaymentsPanel';
import LogisticsPanel from './LogisticsPanel';
import MarketRates from './MarketRates';
import { 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle, 
  AlertCircle, 
  Sparkles,
  Search,
  Filter,
  ArrowRight,
  Gavel,
  ShieldCheck,
  Maximize2
} from 'lucide-react';
import { toast } from 'sonner';

interface DealerDashboardProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const DealerDashboard: React.FC<DealerDashboardProps> = ({ currentPage, onPageChange }) => {
  const { listings, bids, loadListings, loadBids, listingsLoading, bidsLoading } = useApp();
  const { user } = useAuth();
  const [mapCropFilter, setMapCropFilter] = useState<'soy' | 'maize' | 'wheat'>('soy');
  const [isAutoBidActive, setIsAutoBidActive] = useState(false);

  React.useEffect(() => {
    if (currentPage === 'dashboard') {
      loadListings();
      loadBids();
    } else if (currentPage === 'marketplace') {
      loadListings();
    } else if (currentPage === 'my-bids') {
      loadBids();
    }
  }, [currentPage]);

  const myBids = bids.filter(bid => bid.dealerId === user?.id);
  const pendingBids = myBids.filter(bid => bid.status === 'pending');
  const acceptedBids = myBids.filter(bid => bid.status === 'accepted');

  const isLoadingData = (currentPage === 'dashboard' && (listingsLoading || bidsLoading) && listings.length === 0) ||
                        (currentPage === 'marketplace' && listingsLoading && listings.length === 0) ||
                        (currentPage === 'my-bids' && bidsLoading && bids.length === 0);

  if (isLoadingData) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68dba9] mx-auto mb-4"></div>
      </div>
    );
  }

  const handleToggleAutoBid = () => {
    setIsAutoBidActive(!isAutoBidActive);
    toast.success(
      isAutoBidActive 
        ? 'Automated bid triggers deactivated.' 
        : 'Automated AI bid triggers successfully activated for Nebraska!'
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-fadeIn pb-16">
            {/* Header Greeting & Sourcing Badge */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#68dba9]/10 text-[#68dba9] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 border border-[#68dba9]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#68dba9] animate-pulse"></span>
                    Live Sourcing Ops
                  </span>
                  <span className="text-xs text-on-surface-variant font-inter">• Updated 2m ago</span>
                </div>
                <h2 className="font-outfit text-3xl font-extrabold text-white">
                  Welcome back, {user?.name || 'Dealer'}
                </h2>
                <p className="text-sm text-on-surface-variant font-inter mt-1">
                  Verified Procurement Partner • ID: {user?.businessId || 'AT123456'}
                </p>
              </div>
              <button 
                onClick={() => onPageChange('marketplace')}
                className="relative overflow-hidden px-5 py-2.5 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-inter font-bold rounded-xl shadow-lg shadow-[#68dba9]/10 hover:opacity-95 transition-all duration-300 flex items-center gap-2 group self-start md:self-auto"
              >
                Create Buy Order
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats Cards Section */}
            <StatsCards 
              stats={[
                { label: 'Available Listings', value: listings.filter(l => l.status === 'active').length, color: 'green' },
                { label: 'My Total Bids', value: myBids.length, color: 'blue' },
                { label: 'Pending Offers', value: pendingBids.length, color: 'amber' },
                { label: 'Accepted Bids', value: acceptedBids.length, color: 'purple' },
              ]}
            />

            {/* Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Heatmap Widget */}
              <div className="lg:col-span-8 glass-card rounded-3xl p-6 relative overflow-hidden h-[480px] border border-outline-variant/20 flex flex-col justify-between group">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-0 pointer-events-none" />
                
                {/* Overlay Map Graphics */}
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none flex items-center justify-center">
                  <svg className="w-full h-full p-4" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Grid Lines */}
                    <path d="M0 100 H800 M0 200 H800 M0 300 H800" stroke="#3d4a42" strokeWidth="0.5" strokeDasharray="5 5"/>
                    <path d="M200 0 V400 M400 0 V400 M600 0 V400" stroke="#3d4a42" strokeWidth="0.5" strokeDasharray="5 5"/>
                    
                    {/* Supply Routes (Lines) */}
                    <path d="M150 150 Q300 120 450 220" stroke="#68dba9" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M320 280 Q450 180 620 180" stroke="#7dffa2" strokeWidth="1.5" />
                    <path d="M150 150 Q220 280 320 280" stroke="#c0c1ff" strokeWidth="1.5" strokeDasharray="4 4" />
                    <path d="M450 220 Q550 280 620 180" stroke="#68dba9" strokeWidth="2" />

                    {/* Node pulses */}
                    <circle cx="150" cy="150" r="12" fill="#68dba9" fillOpacity="0.1" className="animate-ping" style={{ animationDuration: '3s' }}/>
                    <circle cx="150" cy="150" r="6" fill="#68dba9" />
                    
                    <circle cx="450" cy="220" r="16" fill="#7dffa2" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '4s' }}/>
                    <circle cx="450" cy="220" r="8" fill="#7dffa2" />

                    <circle cx="320" cy="280" r="10" fill="#c0c1ff" fillOpacity="0.1" className="animate-ping" style={{ animationDuration: '2.5s' }}/>
                    <circle cx="320" cy="280" r="5" fill="#c0c1ff" />

                    <circle cx="620" cy="180" r="14" fill="#68dba9" fillOpacity="0.12" className="animate-ping" style={{ animationDuration: '3.5s' }}/>
                    <circle cx="620" cy="180" r="7" fill="#68dba9" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="bg-surface-container-low/90 backdrop-blur-md px-4 py-2 rounded-xl border border-outline-variant/20 flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#68dba9] animate-pulse"></span>
                      <span className="font-outfit font-bold text-sm text-white">Live Sourcing Heatmap</span>
                    </div>

                    <div className="flex gap-1.5 bg-surface-container-low/80 backdrop-blur-sm p-1 rounded-xl border border-outline-variant/10">
                      <button 
                        onClick={() => setMapCropFilter('soy')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold font-inter transition-all ${mapCropFilter === 'soy' ? 'bg-[#68dba9]/20 text-[#68dba9]' : 'text-on-surface-variant hover:text-white'}`}
                      >
                        Soybeans
                      </button>
                      <button 
                        onClick={() => setMapCropFilter('maize')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold font-inter transition-all ${mapCropFilter === 'maize' ? 'bg-[#68dba9]/20 text-[#68dba9]' : 'text-on-surface-variant hover:text-white'}`}
                      >
                        Maize
                      </button>
                      <button 
                        onClick={() => setMapCropFilter('wheat')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold font-inter transition-all ${mapCropFilter === 'wheat' ? 'bg-[#68dba9]/20 text-[#68dba9]' : 'text-on-surface-variant hover:text-white'}`}
                      >
                        Wheat
                      </button>
                    </div>
                  </div>

                  {/* Interactive Overlays */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-auto">
                    <div className="glass-card p-4 rounded-2xl border-l-4 border-l-[#68dba9] bg-surface-container-lowest/80 backdrop-blur-md max-w-sm">
                      <div className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">
                        Active Cluster Region A-04
                      </div>
                      <div className="font-outfit font-bold text-lg text-white">
                        {mapCropFilter === 'soy' ? 'Mato Grosso Hub' : mapCropFilter === 'maize' ? 'Ludhiana Sourcing' : 'Iowa Grain Hub'}
                      </div>
                      <div className="text-xs text-[#68dba9] font-medium mt-1">
                        {mapCropFilter === 'soy' ? '12 Active Listings' : mapCropFilter === 'maize' ? '8 Active Listings' : '15 Active Listings'} • Bulk Transit Ready
                      </div>
                    </div>

                    <button className="bg-surface-container-high/90 hover:bg-surface-container-highest border border-outline-variant/30 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all self-end shrink-0">
                      <Maximize2 className="h-5 w-5 text-[#68dba9]" />
                    </button>
                  </div>
                </div>

                {/* AI Insight Floating Card */}
                <div className="absolute top-6 right-6 z-20 glass-card p-4 rounded-2xl max-w-[280px] border-[#68dba9]/20 shadow-2xl opacity-0 md:opacity-100 translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto group-hover:opacity-100 transition-all duration-500 bg-surface-container-lowest/90 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-[#68dba9]" />
                    <span className="font-outfit font-bold text-xs text-[#68dba9]">AI Operations Agent</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    "Supply window opening in Midwestern hub. Regional prices projected to dip 4% in 72 hours. Activate automated triggers?"
                  </p>
                  <button 
                    onClick={handleToggleAutoBid}
                    className={`mt-3 w-full py-2 rounded-xl text-xs font-bold font-inter transition-all duration-300 ${isAutoBidActive ? 'bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30' : 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 hover:bg-[#68dba9]/20'}`}
                  >
                    {isAutoBidActive ? 'Deactivate Auto-Bid' : 'Activate Auto-Bid'}
                  </button>
                </div>
              </div>

              {/* Volume Analytics Widget */}
              <div className="lg:col-span-4 glass-card rounded-3xl p-6 border border-outline-variant/20 flex flex-col justify-between h-[480px]">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-outfit font-bold text-lg text-white">Market Sourcing Volume</h3>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#68dba9]"></div>
                  </div>
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-on-surface-variant">Domestic Sourcing Demand</span>
                        <span className="text-white">78%</span>
                      </div>
                      <div className="w-full bg-surface-container-highest/50 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#68dba9] h-full rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-on-surface-variant">Export Allocation Commitments</span>
                        <span className="text-white">42%</span>
                      </div>
                      <div className="w-full bg-surface-container-highest/50 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#7dffa2] h-full rounded-full" style={{ width: '42%' }}></div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-on-surface-variant">Strategic Safety Reserve</span>
                        <span className="text-white">12%</span>
                      </div>
                      <div className="w-full bg-surface-container-highest/50 h-2 rounded-full overflow-hidden">
                        <div className="bg-on-surface-variant/40 h-full rounded-full" style={{ width: '12%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 7-Day Trend Graph */}
                <div className="pt-6 border-t border-outline-variant/10">
                  <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-4">
                    7-Day Price Spot Flux
                  </div>
                  <div className="h-20 flex items-end justify-between gap-1.5">
                    <div className="w-full bg-[#68dba9]/10 rounded-t-lg hover:bg-[#68dba9]/30 transition-all duration-300 cursor-pointer h-[40%]" title="Day 1: $230"></div>
                    <div className="w-full bg-[#68dba9]/10 rounded-t-lg hover:bg-[#68dba9]/30 transition-all duration-300 cursor-pointer h-[60%]" title="Day 2: $234"></div>
                    <div className="w-full bg-[#68dba9]/10 rounded-t-lg hover:bg-[#68dba9]/30 transition-all duration-300 cursor-pointer h-[50%]" title="Day 3: $232"></div>
                    <div className="w-full bg-[#68dba9]/10 rounded-t-lg hover:bg-[#68dba9]/30 transition-all duration-300 cursor-pointer h-[75%]" title="Day 4: $238"></div>
                    <div className="w-full bg-[#68dba9]/15 rounded-t-lg hover:bg-[#68dba9]/40 transition-all duration-300 cursor-pointer h-[90%]" title="Day 5: $242"></div>
                    <div className="w-full bg-[#68dba9]/15 rounded-t-lg hover:bg-[#68dba9]/40 transition-all duration-300 cursor-pointer h-[70%]" title="Day 6: $239"></div>
                    <div className="w-full bg-[#68dba9] rounded-t-lg h-[82%]" title="Today: $241"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Logistics & Bidding Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Logistics Pipeline */}
              <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-outfit font-bold text-lg text-white">Logistics Pipeline</h3>
                      <p className="text-xs text-on-surface-variant font-inter mt-0.5">Real-time procurement & ETA tracking</p>
                    </div>
                    <button 
                      onClick={() => onPageChange('logistics')}
                      className="px-3 py-1.5 bg-surface-container-high/65 hover:bg-surface-container-highest border border-outline-variant/20 rounded-xl text-xs font-semibold text-white transition-all flex items-center gap-1.5"
                    >
                      <Filter className="h-3.5 w-3.5 text-[#68dba9]" />
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* Row 1 */}
                    <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-surface-container-low/40 hover:bg-surface-container-low border border-outline-variant/10 hover:border-[#68dba9]/20 transition-all duration-300 cursor-pointer">
                      <div className="w-10 h-10 bg-[#7dffa2]/10 rounded-xl flex items-center justify-center shrink-0">
                        <Truck className="h-5 w-5 text-[#7dffa2]" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-0.5">
                          <div className="font-inter font-bold text-sm text-white truncate">SHP-40291 • Corn Kernels</div>
                          <span className="text-[9px] bg-[#7dffa2]/15 text-[#7dffa2] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">EN ROUTE</span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-on-surface-variant font-inter">
                          <span className="flex items-center gap-0.5"><MapPin className="h-3 w-3" /> Iowa → Chicago</span>
                          <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" /> ETA: 4h 20m</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-inter font-bold text-sm text-white">45,000 kg</div>
                        <div className="text-[10px] text-[#68dba9]">On Schedule</div>
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-surface-container-low/40 hover:bg-surface-container-low border border-outline-variant/10 hover:border-[#68dba9]/20 transition-all duration-300 cursor-pointer">
                      <div className="w-10 h-10 bg-[#ffb4ab]/10 rounded-xl flex items-center justify-center shrink-0">
                        <AlertCircle className="h-5 w-5 text-[#ffb4ab]" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-0.5">
                          <div className="font-inter font-bold text-sm text-white truncate">SHP-40315 • Soybeans</div>
                          <span className="text-[9px] bg-[#ffb4ab]/15 text-[#ffb4ab] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">DELAYED</span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-on-surface-variant font-inter">
                          <span className="flex items-center gap-0.5"><MapPin className="h-3 w-3" /> Omaha → St. Louis</span>
                          <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" /> ETA: +2h</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-inter font-bold text-sm text-white">32,400 kg</div>
                        <div className="text-[10px] text-[#ffb4ab]">Weather Alert</div>
                      </div>
                    </div>

                    {/* Row 3 */}
                    <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-surface-container-low/40 hover:bg-surface-container-low border border-outline-variant/10 hover:border-[#68dba9]/20 transition-all duration-300 cursor-pointer">
                      <div className="w-10 h-10 bg-[#68dba9]/10 rounded-xl flex items-center justify-center shrink-0">
                        <CheckCircle className="h-5 w-5 text-[#68dba9]" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-0.5">
                          <div className="font-inter font-bold text-sm text-white truncate">SHP-39882 • Barley</div>
                          <span className="text-[9px] bg-[#68dba9]/15 text-[#68dba9] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">DELIVERED</span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-on-surface-variant font-inter">
                          <span className="flex items-center gap-0.5"><MapPin className="h-3 w-3" /> Fargo → Duluth</span>
                          <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" /> Completed</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-inter font-bold text-sm text-white">112,000 kg</div>
                        <div className="text-[10px] text-on-surface-variant">Signature verified</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bidding Activity */}
              <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-outfit font-bold text-lg text-white">Active Negotiation Hub</h3>
                    <button 
                      onClick={() => onPageChange('my-bids')}
                      className="text-[#68dba9] font-inter font-bold text-xs hover:underline"
                    >
                      View All Rooms
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Bid Card 1 */}
                    <div className="relative pl-4 border-l-2 border-[#ffb4ab] py-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-inter font-bold text-sm text-white">Lot #8812 - Premium Wheat</div>
                          <p className="text-xs text-on-surface-variant mt-0.5">
                            Current Bid: <span className="text-white font-bold">₹218.40/q</span>
                          </p>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <div className="text-[10px] text-[#ffb4ab] font-bold flex items-center gap-1">
                            <Clock className="h-3 w-3" /> 04:12:15
                          </div>
                          <button 
                            onClick={() => onPageChange('marketplace')}
                            className="mt-1.5 px-3 py-1 rounded-lg border border-[#ffb4ab]/30 text-[#ffb4ab] text-xs font-bold hover:bg-[#ffb4ab]/10 transition-all"
                          >
                            Outbid
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bid Card 2 */}
                    <div className="relative pl-4 border-l-2 border-[#68dba9] py-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-inter font-bold text-sm text-white">Lot #8824 - Grade A Soy</div>
                          <p className="text-xs text-on-surface-variant mt-0.5">
                            Current Bid: <span className="text-white font-bold">₹412.00/q</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-[#68dba9] font-bold flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" /> Leading
                          </div>
                          <div className="text-[10px] text-on-surface-variant mt-1">Ends in 2d 4h</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent activity card log */}
                <div className="bg-surface-container-low/40 p-4 rounded-2xl border border-outline-variant/10 mt-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider font-inter">Recent Activity</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#68dba9]"></span>
                  </div>
                  <div className="space-y-2.5 font-inter text-xs text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-surface-container-high/60 flex items-center justify-center shrink-0">
                        <TrendingUp className="h-3 w-3 text-[#68dba9]" />
                      </div>
                      <p className="truncate">You outbid <span className="text-white font-semibold">Miller Farms</span> on Lot #91</p>
                      <span className="ml-auto text-[10px] text-on-surface-variant shrink-0">2m ago</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-surface-container-high/60 flex items-center justify-center shrink-0">
                        <Gavel className="h-3 w-3 text-[#7dffa2]" />
                      </div>
                      <p className="truncate">New counter-quote received for <span className="text-white font-semibold">Logistics #A4</span></p>
                      <span className="ml-auto text-[10px] text-on-surface-variant shrink-0">15m ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Sourcing Overview */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-outfit font-bold text-xl text-white">Recommended Procurement Listings</h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">Crops available for immediate bidding matching your business profile</p>
                </div>
                <button 
                  onClick={() => onPageChange('marketplace')}
                  className="text-[#68dba9] text-xs font-bold font-inter hover:underline flex items-center gap-1"
                >
                  View Marketplace
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 w-full">
                <div className="lg:col-span-2 space-y-6 min-w-0">
                  <Marketplace listings={listings.filter(l => l.status === 'active').slice(0, 4)} />
                  <MarketRates />
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'marketplace':
        return <Marketplace listings={listings.filter(l => l.status === 'active')} />;
      
      case 'my-bids':
        return <BidsPanel bids={myBids} />;
      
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

export default DealerDashboard;