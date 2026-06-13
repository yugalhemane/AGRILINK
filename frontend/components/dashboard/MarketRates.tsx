'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

interface CropRate {
  id: string;
  crop: string;
  variety: string;
  mandi: string;
  baseRate: number; // in Rs per Quintal
  currentRate: number;
  change: number; // percentage change
  trend: 'up' | 'down';
  flashing: 'up' | 'down' | null;
}

const initialRates: CropRate[] = [
  { id: '1', crop: 'Wheat', variety: 'Sharbati', mandi: 'Indore, MP', baseRate: 2150, currentRate: 2150, change: 1.2, trend: 'up', flashing: null },
  { id: '2', crop: 'Basmati Rice', variety: '1121 Pusa', mandi: 'Karnal, HR', baseRate: 3850, currentRate: 3850, change: 2.4, trend: 'up', flashing: null },
  { id: '3', crop: 'Yellow Corn', variety: 'Hybrid-9', mandi: 'Nagpur, MH', baseRate: 1890, currentRate: 1890, change: -0.8, trend: 'down', flashing: null },
  { id: '4', crop: 'Cotton', variety: 'Shankar-6', mandi: 'Guntur, AP', baseRate: 6700, currentRate: 6700, change: 0.5, trend: 'up', flashing: null },
  { id: '5', crop: 'Potatoes', variety: 'Jyoti', mandi: 'Hooghly, WB', baseRate: 1450, currentRate: 1450, change: -1.5, trend: 'down', flashing: null },
  { id: '6', crop: 'Red Onions', variety: 'Nasik Quality', mandi: 'Nashik, MH', baseRate: 2400, currentRate: 2400, change: 3.8, trend: 'up', flashing: null },
  { id: '7', crop: 'Tomatoes', variety: 'Desi Red', mandi: 'Kolar, KA', baseRate: 1950, currentRate: 1950, change: -4.2, trend: 'down', flashing: null },
  { id: '8', crop: 'Carrots', variety: 'Ooty Long', mandi: 'Pune, MH', baseRate: 2600, currentRate: 2600, change: 1.7, trend: 'up', flashing: null },
];

const MarketRates = () => {
  const [rates, setRates] = useState<CropRate[]>(initialRates);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      // Pick 1 to 2 random crops to update
      const itemsToUpdateCount = Math.floor(Math.random() * 2) + 1;
      const updatedRates = [...rates];

      for (let i = 0; i < itemsToUpdateCount; i++) {
        const randomIndex = Math.floor(Math.random() * rates.length);
        const crop = { ...updatedRates[randomIndex] };

        // Fluctuate price by -15 to +15 Rupees
        const changeAmount = Math.floor(Math.random() * 31) - 15;
        if (changeAmount !== 0) {
          const oldRate = crop.currentRate;
          const newRate = crop.currentRate + changeAmount;
          
          // Constrain within 10% of base rate
          if (newRate >= crop.baseRate * 0.9 && newRate <= crop.baseRate * 1.1) {
            crop.currentRate = newRate;
            
            // Recalculate percent change from base
            const diffPercent = ((newRate - crop.baseRate) / crop.baseRate) * 100;
            crop.change = parseFloat(diffPercent.toFixed(2));
            crop.trend = diffPercent >= 0 ? 'up' : 'down';
            crop.flashing = newRate > oldRate ? 'up' : 'down';
          }
        }
        updatedRates[randomIndex] = crop;
      }

      setRates(updatedRates);
      setLastUpdated(new Date());

      // Remove flashing state after 1.5 seconds
      setTimeout(() => {
        setRates(prev => prev.map(r => ({ ...r, flashing: null })));
      }, 1500);

    }, 8000); // Ticker updates every 8 seconds

    return () => clearInterval(interval);
  }, [rates]);

  return (
    <Card className="border border-gray-200 shadow-sm overflow-hidden bg-white/70 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-gray-100">
        <div>
          <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
            <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
            Live Mandi Commodity Rates
          </CardTitle>
          <p className="text-xs text-gray-500 mt-1">Average wholesale rates in major APMC markets</p>
        </div>
        <div className="flex items-center text-xs text-gray-500">
          <RefreshCw className="h-3.5 w-3.5 mr-1.5 animate-spin" style={{ animationDuration: '4s' }} />
          Live updates: {lastUpdated.toLocaleTimeString()}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-500 font-semibold uppercase text-xs">
                <th className="py-3.5 px-4">Commodity</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">Variety</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">Primary Mandi</th>
                <th className="py-3.5 px-4 text-right">Rate (per Quintal)</th>
                <th className="py-3.5 px-4 text-center">Daily Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rates.map((row) => (
                <tr 
                  key={row.id} 
                  className={`transition-colors duration-500 ${
                    row.flashing === 'up' 
                      ? 'bg-green-50/70' 
                      : row.flashing === 'down' 
                      ? 'bg-red-50/70' 
                      : 'hover:bg-gray-50/30'
                  }`}
                >
                  <td className="py-3.5 px-4 font-semibold text-gray-900">{row.crop}</td>
                  <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell">{row.variety}</td>
                  <td className="py-3.5 px-4 text-gray-500 text-xs hidden sm:table-cell">{row.mandi}</td>
                  <td className="py-3.5 px-4 text-right font-bold tabular-nums">
                    <span className={`transition-all duration-300 ${
                      row.flashing === 'up' 
                        ? 'text-green-600 scale-105' 
                        : row.flashing === 'down' 
                        ? 'text-red-600 scale-105' 
                        : 'text-gray-950'
                    }`}>
                      ₹{row.currentRate.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge 
                      variant="outline" 
                      className={`inline-flex items-center gap-1 font-semibold ${
                        row.trend === 'up' 
                          ? 'border-green-200 bg-green-50 text-green-700' 
                          : 'border-red-200 bg-red-50 text-red-700'
                      }`}
                    >
                      {row.trend === 'up' ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {row.change >= 0 ? '+' : ''}{row.change}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketRates;
