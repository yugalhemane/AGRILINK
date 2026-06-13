'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { type Listing } from '@/contexts/AppContext';
import ListingsGrid from './ListingsGrid';
import { Search, Filter, Sparkles, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

interface MarketplaceProps {
  listings: Listing[];
}

const Marketplace: React.FC<MarketplaceProps> = ({ listings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [minQuality, setMinQuality] = useState(70);

  // Get unique crop types and locations
  const cropTypes = Array.from(new Set(listings.map(l => l.cropType))).sort();
  const locations = Array.from(new Set(listings.map(l => l.location.split(',')[1]?.trim() || l.location))).sort();

  // Filter and sort listings
  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.cropType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.variety?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCrop = cropFilter === 'all' || listing.cropType === cropFilter;
    const matchesLocation = locationFilter === 'all' || listing.location.includes(locationFilter);
    
    // Simulate quality matches (use grade or a mock quality score)
    const qualityScore = listing.grade === 'A' ? 95 : listing.grade === 'B' ? 85 : 75;
    const matchesQuality = qualityScore >= minQuality;
    
    return matchesSearch && matchesCrop && matchesLocation && matchesQuality;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.pricePerUnit - b.pricePerUnit;
      case 'price-high':
        return b.pricePerUnit - a.pricePerUnit;
      case 'quantity':
        return b.quantity - a.quantity;
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Hero Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-[#68dba9]/10 text-[#68dba9] text-[10px] font-bold uppercase tracking-wider border border-[#68dba9]/20">
              Live Market
            </span>
            <span className="text-xs text-on-surface-variant font-inter">• Updated 2m ago</span>
          </div>
          <h2 className="font-outfit text-3xl font-extrabold text-white">Dealer Marketplace</h2>
          <p className="text-sm text-on-surface-variant mt-1 max-w-2xl font-inter">
            Source bulk commodities directly with AI-driven quality validation and logistics ready-states.
          </p>
        </div>
        <button 
          onClick={() => toast.success('Opening Procurement Order Wizard...')}
          className="px-5 py-2.5 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-inter font-bold rounded-xl shadow-lg shadow-[#68dba9]/10 hover:opacity-95 transition-all self-start md:self-auto flex items-center gap-1.5 text-sm"
        >
          Create Buy Order
        </button>
      </div>

      {/* Dashboard Stats (Glass Bento Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="flex items-center justify-between mb-1">
            <span className="text-on-surface-variant text-xs font-semibold font-inter">Average Wheat Grade</span>
            <Sparkles className="h-4 w-4 text-[#68dba9]" />
          </div>
          <div className="text-xl font-outfit font-extrabold text-white">A++ Quality</div>
          <div className="mt-1 text-[#68dba9] text-[10px] flex items-center gap-0.5">
            <TrendingUp className="h-3 w-3" /> +2.4% vs last week
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="flex items-center justify-between mb-1">
            <span className="text-on-surface-variant text-xs font-semibold font-inter">Global Volume</span>
            <span className="text-xs text-on-surface-variant font-bold font-inter">MT</span>
          </div>
          <div className="text-xl font-outfit font-extrabold text-white">1.2M MT</div>
          <div className="mt-1 text-on-surface-variant text-[10px]">Total available capacity</div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="flex items-center justify-between mb-1">
            <span className="text-on-surface-variant text-xs font-semibold font-inter">Active Orders</span>
            <span className="text-xs text-on-surface-variant font-bold font-inter">QTY</span>
          </div>
          <div className="text-xl font-outfit font-extrabold text-white">2,482 Orders</div>
          <div className="mt-1 text-[#7dffa2] text-[10px] flex items-center gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7dffa2] animate-pulse"></span>
            Real-time execution
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="flex items-center justify-between mb-1">
            <span className="text-on-surface-variant text-xs font-semibold font-inter">Network Integrity</span>
          </div>
          <div className="text-xl font-outfit font-extrabold text-[#68dba9]">Secure</div>
          <div className="mt-1 text-on-surface-variant text-[10px]">AI Inspection Shield Active</div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 shrink-0 space-y-6">
          <div className="glass-card p-5 rounded-2xl border border-outline-variant/20 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant/10">
              <h3 className="font-outfit font-bold text-sm text-white flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-[#68dba9]" />
                Filter Options
              </h3>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setCropFilter('all');
                  setLocationFilter('all');
                  setSortBy('newest');
                  setMinQuality(70);
                }}
                className="text-[10px] text-on-surface-variant font-bold font-inter hover:text-white transition-colors"
              >
                Reset
              </button>
            </div>

            {/* Search input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Search Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant h-4 w-4" />
                <Input
                  placeholder="Search variety, farmer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>
            </div>

            {/* Crop Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Crop Commodity</label>
              <Select value={cropFilter} onValueChange={setCropFilter}>
                <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter">
                  <SelectValue placeholder="All Commodities" />
                </SelectTrigger>
                <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                  <SelectItem value="all">All Commodities</SelectItem>
                  {cropTypes.map(crop => (
                    <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Sourcing Region</label>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Quality Slider */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                <span>Min Quality Score</span>
                <span className="text-[#68dba9]">{minQuality}%</span>
              </div>
              <input 
                type="range" 
                min="70" 
                max="99" 
                value={minQuality} 
                onChange={(e) => setMinQuality(parseInt(e.target.value))}
                className="w-full h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-[#68dba9]" 
              />
              <div className="flex justify-between text-[9px] text-on-surface-variant font-medium font-inter">
                <span>70% (Standard)</span>
                <span>99% (Premium)</span>
              </div>
            </div>

            {/* Sort Order */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Sort Telemetry</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="quantity">Highest Quantity</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="glass-card p-5 rounded-2xl border border-[#68dba9]/20 bg-gradient-to-br from-[#68dba9]/5 to-transparent">
            <div className="flex items-center gap-2 mb-2 text-[#68dba9]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span className="font-outfit font-bold text-xs">AI Agent Sourcing Tip</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-inter">
              Wheat contracts in northern region hubs are showing 4.2% tighter yields next cycle. Secure long-term options now before local indices adjust.
            </p>
          </div>
        </aside>

        {/* Listings Grid Area */}
        <div className="flex-grow min-w-0">
          <ListingsGrid 
            listings={filteredListings} 
            title={`Active Trade Lots (${filteredListings.length})`}
          />
        </div>
      </div>
    </div>
  );
};

export default Marketplace;