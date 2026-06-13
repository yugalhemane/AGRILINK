'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  MapPin, 
  Search, 
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Info
} from 'lucide-react';
import { toast } from 'sonner';

interface MandiRow {
  crop: string;
  mandi: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  change: number; // positive or negative percentage
}

const MOCK_MANDI_RATES: MandiRow[] = [
  { crop: 'Basmati Rice', mandi: 'Karnal Mandi', state: 'Haryana', minPrice: 6200, maxPrice: 6800, modalPrice: 6500, change: 1.8 },
  { crop: 'Wheat (Sarbati)', mandi: 'Indore Mandi', state: 'Madhya Pradesh', minPrice: 2400, maxPrice: 2850, modalPrice: 2600, change: -0.5 },
  { crop: 'Cotton (Long Staple)', mandi: 'Guntur Mandi', state: 'Andhra Pradesh', minPrice: 6800, maxPrice: 7400, modalPrice: 7100, change: 2.3 },
  { crop: 'Yellow Corn', mandi: 'Devanere Mandi', state: 'Karnataka', minPrice: 1950, maxPrice: 2200, modalPrice: 2100, change: 0.8 },
  { crop: 'Red Onions', mandi: 'Lasalgaon Mandi', state: 'Maharashtra', minPrice: 1600, maxPrice: 2300, modalPrice: 1950, change: -4.2 },
  { crop: 'Potatoes (Jyoti)', mandi: 'Agra Mandi', state: 'Uttar Pradesh', minPrice: 1400, maxPrice: 1800, modalPrice: 1650, change: 1.2 },
  { crop: 'Basmati Rice', mandi: 'Amritsar Mandi', state: 'Punjab', minPrice: 6000, maxPrice: 6600, modalPrice: 6350, change: 0.9 },
  { crop: 'Yellow Corn', mandi: 'Chhindwara Mandi', state: 'Madhya Pradesh', minPrice: 1800, maxPrice: 2150, modalPrice: 2000, change: -1.1 }
];

const HISTORIC_DATA = [
  { day: 'Day 1', price: 2450 },
  { day: 'Day 5', price: 2480 },
  { day: 'Day 10', price: 2510 },
  { day: 'Day 15', price: 2490 },
  { day: 'Day 20', price: 2530 },
  { day: 'Day 25', price: 2580 },
  { day: 'Day 30', price: 2600 }
];

const MarketIntel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('all');
  const [mandiRates, setMandiRates] = useState<MandiRow[]>(MOCK_MANDI_RATES);
  const [selectedMandi, setSelectedMandi] = useState<MandiRow>(MOCK_MANDI_RATES[1]); // sarbati wheat

  // Live market rate fetching
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
        const res = await fetch(`${apiBase}/api/market/rates`);
        if (!res.ok) throw new Error("Failed to fetch rates");
        const data = await res.json();
        if (data.rates) {
          const domesticRates = data.rates.filter((r: any) => !r.isGlobal);
          if (domesticRates.length > 0) {
            setMandiRates(domesticRates);
            setSelectedMandi(prev => {
              const updated = domesticRates.find((r: any) => r.mandi === prev.mandi && r.crop === prev.crop);
              return updated || domesticRates[1] || prev;
            });
          }
        }
      } catch (err) {
        console.warn("Could not retrieve live rates from API, using mock baseline", err);
      }
    };

    fetchRates();
    const interval = setInterval(fetchRates, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredMandi = mandiRates.filter((row) => {
    const matchesSearch = row.mandi.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          row.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = filterCrop === 'all' || row.crop.toLowerCase().includes(filterCrop.toLowerCase());
    return matchesSearch && matchesCrop;
  });

  // SVG Chart Config
  const svgWidth = 500;
  const svgHeight = 200;
  const padding = 48;
  const chartWidth = svgWidth - padding * 2;
  const chartHeight = svgHeight - padding * 2;

  const minVal = Math.min(...HISTORIC_DATA.map(d => d.price)) * 0.98;
  const maxVal = Math.max(...HISTORIC_DATA.map(d => d.price)) * 1.02;

  const points = HISTORIC_DATA.map((d, index) => {
    const x = padding + (index / (HISTORIC_DATA.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((d.price - minVal) / (maxVal - minVal)) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Info Panel */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/20">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="h-7 w-7 text-[#68dba9] animate-pulse" />
            Mandi Prices & Market Intelligence
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Browse real-time market arrivals, track historical price indices, and check AI-powered commodity buy/sell alerts.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left column: SVG Chart & Forecast */}
        <div className="lg:col-span-8 space-y-6">
          {/* Price History Chart */}
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-outfit text-base font-bold text-white">Price Index Trend (30 Days)</h3>
                <p className="text-[10px] text-on-surface-variant mt-0.5 font-inter">Commodity: {selectedMandi.crop} ({selectedMandi.mandi})</p>
              </div>
              <div className="text-right">
                <span className="text-lg font-outfit font-extrabold text-white block">₹{selectedMandi.modalPrice} / q</span>
                <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold mt-1 px-2 py-0.5 rounded-full ${
                  selectedMandi.change >= 0 ? 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {selectedMandi.change >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(selectedMandi.change)}%
                </span>
              </div>
            </div>

            {/* Glowing Custom SVG Line Chart */}
            <div className="relative w-full overflow-hidden flex justify-center bg-surface-container-lowest/30 p-4 rounded-2xl border border-outline-variant/10">
              <svg 
                viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
                className="w-full max-w-[550px] overflow-visible"
              >
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#68dba9" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#68dba9" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
                  const y = padding + r * chartHeight;
                  const price = Math.round(maxVal - r * (maxVal - minVal));
                  return (
                    <g key={i}>
                      <line 
                        x1={padding} 
                        y1={y} 
                        x2={svgWidth - padding} 
                        y2={y} 
                        stroke="rgba(61, 74, 66, 0.2)" 
                        strokeWidth="1" 
                        strokeDasharray="4 4"
                      />
                      <text 
                        x={padding - 8} 
                        y={y + 3} 
                        fontSize="8" 
                        fill="#bccac0" 
                        textAnchor="end"
                        className="font-inter font-semibold"
                      >
                        ₹{price}
                      </text>
                    </g>
                  );
                })}

                {/* Shaded Area Under Line */}
                <path
                  d={`M ${padding},${padding + chartHeight} L ${points} L ${svgWidth - padding},${padding + chartHeight} Z`}
                  fill="url(#chartGradient)"
                />

                {/* Glowing Line */}
                <polyline
                  fill="none"
                  stroke="#68dba9"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                  className="drop-shadow-[0_4px_6px_rgba(104,219,169,0.3)]"
                />

                {/* Circles for Data Nodes */}
                {HISTORIC_DATA.map((d, index) => {
                  const x = padding + (index / (HISTORIC_DATA.length - 1)) * chartWidth;
                  const y = padding + chartHeight - ((d.price - minVal) / (maxVal - minVal)) * chartHeight;
                  return (
                    <g key={index} className="group cursor-pointer">
                      <circle 
                        cx={x} 
                        cy={y} 
                        r="4" 
                        fill="#68dba9" 
                        stroke="#10131c" 
                        strokeWidth="2"
                        className="transition-all hover:scale-125"
                      />
                      <text 
                        x={x} 
                        y={y - 10} 
                        fontSize="8" 
                        fontWeight="bold"
                        fill="#white" 
                        textAnchor="middle"
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-black px-1"
                      >
                        ₹{d.price}
                      </text>
                    </g>
                  );
                })}

                {/* Day Labels */}
                {HISTORIC_DATA.map((d, index) => {
                  const x = padding + (index / (HISTORIC_DATA.length - 1)) * chartWidth;
                  return (
                    <text 
                      key={index} 
                      x={x} 
                      y={svgHeight - padding + 15} 
                      fontSize="8" 
                      fill="#bccac0" 
                      textAnchor="middle"
                      className="font-inter font-semibold"
                    >
                      {d.day}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* AI Advisor Panel */}
          <div className="glass-card rounded-3xl border border-[#68dba9]/20 bg-gradient-to-r from-[#25a475]/10 to-[#10131c]/50 p-6">
            <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-[#68dba9]" />
              AI Market Advisory Index
            </h3>

            <div className="grid md:grid-cols-3 gap-4 font-inter text-xs">
              <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl text-center flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold text-on-surface-variant block mb-2">Buy/Sell rating</span>
                  <span className="text-xs font-bold text-[#68dba9] bg-[#68dba9]/10 border border-[#68dba9]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    STRONG HOLD
                  </span>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-4 leading-relaxed">
                  Prices are expected to rise by 4.8% over the next 15 days due to late monsoon arrivals.
                </p>
              </div>

              <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl text-center flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold text-on-surface-variant block mb-2">Estimated yield</span>
                  <span className="text-xs font-bold text-[#7dffa2] bg-[#7dffa2]/10 border border-[#7dffa2]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    +12.4% YoY
                  </span>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-4 leading-relaxed">
                  Regional harvest volume is matching historical highs, creating long-term supply stabilization.
                </p>
              </div>

              <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl text-center flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold text-on-surface-variant block mb-2">Volatility rating</span>
                  <span className="text-xs font-bold text-[#c0c1ff] bg-[#c0c1ff]/10 border border-[#c0c1ff]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    MEDIUM (14%)
                  </span>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-4 leading-relaxed">
                  Fluctuations expected on onion/potato due to logistics delays from Maharashtra highways.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Mandi Rates Table */}
        <div className="lg:col-span-4 glass-card rounded-3xl border border-outline-variant/20 overflow-hidden flex flex-col h-[520px]">
          <div className="p-5 border-b border-outline-variant/15 bg-surface-container-low/20 shrink-0">
            <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2 mb-3">
              <MapPin className="h-4.5 w-4.5 text-[#68dba9]" />
              Mandi Rates Feed
            </h3>
            
            {/* Search Input */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-3 h-4 w-4 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search state or mandi name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-[#68dba9] text-white placeholder:text-on-surface-variant/40"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
              {['all', 'rice', 'wheat', 'cotton', 'onions', 'potatoes'].map((cropOpt) => (
                <button
                  key={cropOpt}
                  onClick={() => setFilterCrop(cropOpt)}
                  className={`text-[9px] font-bold px-2.5 py-1.5 rounded-lg border capitalize shrink-0 transition-all ${
                    filterCrop === cropOpt
                      ? 'bg-[#68dba9] text-[#003825] border-[#68dba9]'
                      : 'bg-surface-container-low text-on-surface-variant border-outline-variant/20 hover:text-white'
                  }`}
                >
                  {cropOpt}
                </button>
              ))}
            </div>
          </div>

          {/* Table feed scrollable */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-inter text-xs">
            {filteredMandi.map((row, idx) => (
              <div 
                key={idx}
                onClick={() => {
                  setSelectedMandi(row);
                  toast.info(`Switched index chart to ${row.crop} at ${row.mandi}.`);
                }}
                className={`p-3 border rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedMandi.mandi === row.mandi && selectedMandi.crop === row.crop
                    ? 'border-[#68dba9] bg-[#68dba9]/10 shadow-sm scale-[1.01]'
                    : 'border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[9px] font-bold text-[#68dba9] bg-[#68dba9]/10 border border-[#68dba9]/20 px-2 py-0.5 rounded capitalize">
                      {row.crop}
                    </span>
                    <h4 className="font-semibold text-xs text-white mt-2 leading-tight">{row.mandi}</h4>
                    <p className="text-[9px] text-on-surface-variant mt-0.5">{row.state}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-white block">₹{row.modalPrice}</span>
                    <span className="text-[9px] text-on-surface-variant block">Modal Avg</span>
                    <span className={`inline-flex items-center gap-0.5 text-[9px] font-bold mt-1 px-1.5 py-0.5 rounded ${
                      row.change >= 0 ? 'bg-[#68dba9]/10 text-[#68dba9]' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {row.change >= 0 ? '+' : ''}{row.change}%
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {filteredMandi.length === 0 && (
              <div className="py-12 text-center text-xs text-on-surface-variant">
                No mandi records found matching your filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketIntel;
