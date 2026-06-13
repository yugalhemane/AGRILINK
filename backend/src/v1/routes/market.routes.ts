import { Router } from "express";

export const router = Router();

interface MarketItem {
  crop: string;
  mandi?: string;
  state?: string;
  basePrice: number;
  minPrice?: number;
  maxPrice?: number;
  currency: string;
  change: number;
  isGlobal?: boolean;
}

const baseRates: MarketItem[] = [
  // Global commodities for the landing page
  { crop: "Wheat", basePrice: 6.42, currency: "$", change: 2.4, isGlobal: true },
  { crop: "Soybeans", basePrice: 13.18, currency: "$", change: -0.8, isGlobal: true },
  { crop: "Corn", basePrice: 4.85, currency: "$", change: 1.1, isGlobal: true },
  
  // Indian Mandi Crops matching MarketIntel mock data
  { crop: "Basmati Rice", mandi: "Karnal Mandi", state: "Haryana", basePrice: 6500, minPrice: 6200, maxPrice: 6800, currency: "₹", change: 1.8 },
  { crop: "Wheat (Sarbati)", mandi: "Indore Mandi", state: "Madhya Pradesh", basePrice: 2600, minPrice: 2400, maxPrice: 2850, currency: "₹", change: -0.5 },
  { crop: "Cotton (Long Staple)", mandi: "Guntur Mandi", state: "Andhra Pradesh", basePrice: 7100, minPrice: 6800, maxPrice: 7400, currency: "₹", change: 2.3 },
  { crop: "Yellow Corn", mandi: "Devanere Mandi", state: "Karnataka", basePrice: 2100, minPrice: 1950, maxPrice: 2200, currency: "₹", change: 0.8 },
  { crop: "Red Onions", mandi: "Lasalgaon Mandi", state: "Maharashtra", basePrice: 1950, minPrice: 1600, maxPrice: 2300, currency: "₹", change: -4.2 },
  { crop: "Potatoes (Jyoti)", mandi: "Agra Mandi", state: "Uttar Pradesh", basePrice: 1650, minPrice: 1400, maxPrice: 1800, currency: "₹", change: 1.2 },
  { crop: "Basmati Rice", mandi: "Amritsar Mandi", state: "Punjab", basePrice: 6350, minPrice: 6000, maxPrice: 6600, currency: "₹", change: 0.9 },
  { crop: "Yellow Corn", mandi: "Chhindwara Mandi", state: "Madhya Pradesh", basePrice: 2000, minPrice: 1800, maxPrice: 2150, currency: "₹", change: -1.1 }
];

router.get("/rates", (_req, res) => {
  const liveRates = baseRates.map((item) => {
    // Generate a random minor fluctuation between -0.4% and +0.4%
    const fluctuationPercent = (Math.random() - 0.5) * 0.008;
    const currentPrice = Number((item.basePrice * (1 + fluctuationPercent)).toFixed(2));
    
    // Calculate new min/max values for Indian Mandi Crops dynamically
    let minPrice = item.minPrice;
    let maxPrice = item.maxPrice;
    if (minPrice && maxPrice) {
      minPrice = Math.round(minPrice * (1 + fluctuationPercent));
      maxPrice = Math.round(maxPrice * (1 + fluctuationPercent));
    }

    // Adjust percent change from baseline
    const changeOffset = Number(((currentPrice - item.basePrice) / item.basePrice * 100).toFixed(2));
    const currentChange = Number((item.change + changeOffset).toFixed(1));

    return {
      crop: item.crop,
      mandi: item.mandi,
      state: item.state,
      currency: item.currency,
      modalPrice: currentPrice,
      minPrice,
      maxPrice,
      change: currentChange,
      isGlobal: item.isGlobal
    };
  });

  return res.json({ rates: liveRates, timestamp: new Date().toISOString() });
});
