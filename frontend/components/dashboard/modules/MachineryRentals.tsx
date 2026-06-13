'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Key, 
  MapPin, 
  Star, 
  Calendar, 
  PlusCircle, 
  FileCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface Machine {
  id: string;
  name: string;
  category: 'tractor' | 'harvester' | 'drill' | 'tiller';
  ratePerDay: number;
  rating: number;
  reviewsCount: number;
  distanceKm: number;
  specs: string; // e.g. "55 HP", "4 Row"
  image: string;
  vendorName: string;
}

const MOCK_MACHINERY: Machine[] = [
  {
    id: 'mach-1',
    name: 'John Deere 5050D Tractor (Dual Clutch)',
    category: 'tractor',
    ratePerDay: 1800,
    rating: 4.9,
    reviewsCount: 42,
    distanceKm: 3.5,
    specs: '50 HP',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Indore Machinery Rentals'
  },
  {
    id: 'mach-2',
    name: 'Pneumatic Automatic Sowing Seed Drill',
    category: 'drill',
    ratePerDay: 1200,
    rating: 4.7,
    reviewsCount: 28,
    distanceKm: 5.1,
    specs: '9 Row',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Kisaan Sahayak Hub'
  },
  {
    id: 'mach-3',
    name: 'Kubota Harvester DC-68G (Rice & Wheat)',
    category: 'harvester',
    ratePerDay: 3500,
    rating: 4.8,
    reviewsCount: 56,
    distanceKm: 8.2,
    specs: '68 HP',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Malwa Custom Harvesters'
  },
  {
    id: 'mach-4',
    name: 'Power Rotary Tiller / Cultivator',
    category: 'tiller',
    ratePerDay: 800,
    rating: 4.6,
    reviewsCount: 31,
    distanceKm: 2.1,
    specs: '12 HP',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Kisaan Sahayak Hub'
  }
];

interface BookingRecord {
  machineName: string;
  ratePerDay: number;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalCost: number;
}

const MachineryRentals = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [startDate, setStartDate] = useState('2026-06-10');
  const [endDate, setEndDate] = useState('2026-06-12');
  const [isListerMode, setIsListerMode] = useState(false);
  
  // Lister inputs
  const [listerName, setListerName] = useState('');
  const [listerRate, setListerRate] = useState(1000);
  const [listerSpecs, setListerSpecs] = useState('');
  
  const [myRentals, setMyRentals] = useState<BookingRecord[]>([
    {
      machineName: "Kubota Harvester DC-68G",
      ratePerDay: 3500,
      startDate: "2026-06-15",
      endDate: "2026-06-17",
      totalDays: 2,
      totalCost: 7000
    }
  ]);

  const handleBook = () => {
    if (!selectedMachine) return;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const totalDays = Math.max(Math.ceil(timeDiff / (1000 * 3600 * 24)), 1);
    const totalCost = selectedMachine.ratePerDay * totalDays;

    const newBooking: BookingRecord = {
      machineName: selectedMachine.name,
      ratePerDay: selectedMachine.ratePerDay,
      startDate,
      endDate,
      totalDays,
      totalCost
    };

    setMyRentals(prev => [newBooking, ...prev]);
    setSelectedMachine(null);
    toast.success(`Reserved ${selectedMachine.name} successfully!`);
  };

  const handleListOwn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listerName.trim()) return;
    
    toast.success(`Successfully listed your ${listerName} for rent! Admin approval pending.`);
    setIsListerMode(false);
    setListerName('');
    setListerSpecs('');
  };

  const filteredMachines = MOCK_MACHINERY.filter(mach => 
    activeCategory === 'all' || mach.category === activeCategory
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Info Panel */}
      <div className="glass-card p-6 rounded-3xl border border-outline-variant/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <Key className="h-7 w-7 text-[#68dba9] animate-pulse" />
            Peer-to-Peer Machinery Rentals
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Rent high-end tractors, sowing drills, and harvesters from neighborhood farmers, or monetize your own idle equipment.
          </p>
        </div>
        <div className="flex gap-2 shrink-0 font-outfit">
          <button 
            onClick={() => setIsListerMode(false)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              !isListerMode 
                ? 'bg-[#68dba9] text-[#003825] shadow-md scale-105' 
                : 'bg-surface-container border border-outline-variant/20 text-white'
            }`}
          >
            Rent Equipment
          </button>
          <button 
            onClick={() => setIsListerMode(true)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isListerMode 
                ? 'bg-[#68dba9] text-[#003825] shadow-md scale-105' 
                : 'bg-surface-container border border-outline-variant/20 text-white'
            }`}
          >
            <PlusCircle className="h-4.5 w-4.5" /> List My Machine
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left column: Catalog list / Listing Form */}
        <div className="lg:col-span-8 space-y-6">
          {!isListerMode ? (
            <div className="space-y-6">
              {/* Category Filter */}
              <div className="glass-card rounded-3xl border border-outline-variant/20 p-4">
                <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
                  {['all', 'tractor', 'drill', 'harvester', 'tiller'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`text-[9px] font-bold px-4 py-2 rounded-xl border capitalize shrink-0 transition-all ${
                        activeCategory === cat
                          ? 'bg-[#68dba9] text-[#003825] border-[#68dba9] shadow-md'
                          : 'bg-surface-container-low text-on-surface-variant border-outline-variant/20 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Machinery list grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {filteredMachines.map((mach) => (
                  <div 
                    key={mach.id}
                    className="glass-card border border-outline-variant/20 rounded-3xl p-4 flex gap-4 hover:border-[#68dba9]/40 transition-all duration-300 group"
                  >
                    {/* Thumbnail */}
                    <div className="h-24 w-24 rounded-2xl shrink-0 overflow-hidden relative border border-outline-variant/20 bg-slate-900">
                      <img src={mach.image} alt={mach.name} className="h-full w-full object-cover opacity-75" />
                    </div>

                    {/* Details */}
                    <div className="flex-grow flex flex-col justify-between min-w-0 font-inter text-xs">
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest bg-surface-container px-2 py-0.5 rounded border border-outline-variant/20">
                            {mach.specs} Spec
                          </span>
                          <span className="text-[9px] text-on-surface-variant font-medium shrink-0 flex items-center gap-0.5">
                            <MapPin className="h-3 w-3 text-[#68dba9]" /> {mach.distanceKm} km
                          </span>
                        </div>
                        <h3 className="font-bold text-white text-xs mt-2 line-clamp-2 leading-snug">
                          {mach.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-1.5 text-[10px]">
                          <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                          <span className="font-bold text-white">{mach.rating}</span>
                          <span className="text-on-surface-variant">({mach.reviewsCount} reviews)</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 border-t border-outline-variant/15 pt-2 shrink-0">
                        <div>
                          <span className="text-xs font-bold text-white block">₹{mach.ratePerDay}</span>
                          <span className="text-[9px] text-on-surface-variant">Per Day</span>
                        </div>
                        <button 
                          onClick={() => setSelectedMachine(mach)}
                          className="bg-[#68dba9] hover:opacity-90 text-[#003825] text-[10px] h-8 px-4 rounded-xl font-outfit font-bold transition-all hover:scale-105"
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Lister Form */
            <div className="glass-card rounded-3xl border border-outline-variant/20 p-6">
              <h3 className="font-outfit text-base font-bold text-white mb-4 flex items-center gap-2 border-b border-outline-variant/15 pb-3">
                <PlusCircle className="h-5 w-5 text-[#68dba9]" /> List Idle Machinery
              </h3>
              <form onSubmit={handleListOwn} className="space-y-4 font-inter text-xs">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-on-surface-variant font-semibold block px-0.5">Machine Name / Model</label>
                    <input 
                      type="text" 
                      placeholder="E.g., Mahindra Arjun 555 DI"
                      value={listerName}
                      onChange={(e) => setListerName(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white placeholder:text-on-surface-variant/40"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-on-surface-variant font-semibold block px-0.5">Category Type</label>
                    <select className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-3 py-2.5 text-xs focus:outline-none text-white">
                      <option value="tractor" className="bg-[#10131c]">Tractor</option>
                      <option value="harvester" className="bg-[#10131c]">Harvester</option>
                      <option value="drill" className="bg-[#10131c]">Seed Drill</option>
                      <option value="tiller" className="bg-[#10131c]">Rotary Cultivator</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-on-surface-variant font-semibold block px-0.5">Desired Rental Rate (₹ per Day)</label>
                    <input 
                      type="number" 
                      value={listerRate}
                      onChange={(e) => setListerRate(Number(e.target.value))}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white placeholder:text-on-surface-variant/40"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-on-surface-variant font-semibold block px-0.5">Specifications / Power (HP)</label>
                    <input 
                      type="text" 
                      placeholder="E.g. 55 HP, 4-Row, 2024 model"
                      value={listerSpecs}
                      onChange={(e) => setListerSpecs(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white placeholder:text-on-surface-variant/40"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/15 flex justify-end gap-3 font-outfit">
                  <button 
                    type="button" 
                    onClick={() => setIsListerMode(false)}
                    className="px-4 py-2 border border-outline-variant/30 text-white rounded-xl hover:bg-surface-container-low text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="h-10 px-5 bg-[#68dba9] hover:opacity-90 text-[#003825] font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition-all"
                  >
                    Submit Listing
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right column: Booked Reservations Queue */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-5 flex flex-col h-[400px]">
            <h3 className="font-outfit text-base font-bold text-white mb-4 border-b border-outline-variant/15 pb-2 flex items-center gap-2 shrink-0">
              <FileCheck className="h-4.5 w-4.5 text-[#68dba9]" />
              Active Reservations
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-3 font-inter text-xs">
              {myRentals.map((rent, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 border border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60 rounded-2xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-bold text-white leading-snug">{rent.machineName}</h4>
                      <p className="text-[10px] text-[#68dba9] font-semibold mt-0.5">₹{rent.ratePerDay} per Day</p>
                    </div>
                    <span className="text-[9px] bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Reserved
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-4 border-t border-outline-variant/10 pt-2.5">
                    <div className="text-[9px] text-on-surface-variant flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#68dba9]" />
                      <span>{rent.startDate} to {rent.endDate}</span>
                    </div>
                    <span className="text-xs font-bold text-white">₹{rent.totalCost} ({rent.totalDays} d)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Selection Modal Overlay */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 bg-[#0b0e17]/85 backdrop-blur-[4px] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md glass-card border border-[#68dba9]/30 shadow-2xl rounded-3xl overflow-hidden p-6 font-inter text-xs">
            <div className="flex items-center justify-between border-b border-outline-variant/15 pb-4 mb-4">
              <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#68dba9]" />
                Reserve Rental Machinery
              </h3>
              <button 
                onClick={() => setSelectedMachine(null)}
                className="text-on-surface-variant hover:text-white transition-colors text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-surface-container-low border border-outline-variant/15 rounded-2xl">
                <img src={selectedMachine.image} alt={selectedMachine.name} className="h-10 w-10 rounded-xl object-cover opacity-85" />
                <div>
                  <h4 className="font-bold text-white leading-snug">{selectedMachine.name}</h4>
                  <p className="text-[10px] text-[#68dba9] font-semibold">Specs: {selectedMachine.specs}</p>
                </div>
              </div>

              {/* Start Date */}
              <div className="space-y-1.5">
                <label className="text-on-surface-variant font-semibold block px-0.5">Start Date</label>
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white"
                />
              </div>

              {/* End Date */}
              <div className="space-y-1.5">
                <label className="text-on-surface-variant font-semibold block px-0.5">End Date</label>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-outline-variant/15 justify-end font-outfit">
                <button 
                  onClick={() => setSelectedMachine(null)}
                  className="px-4 py-2 border border-outline-variant/30 text-white rounded-xl hover:bg-surface-container-low text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleBook}
                  className="h-10 px-5 bg-[#68dba9] hover:opacity-90 text-[#003825] font-bold rounded-xl text-xs flex items-center justify-center gap-1"
                >
                  Confirm & Reserve <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MachineryRentals;
