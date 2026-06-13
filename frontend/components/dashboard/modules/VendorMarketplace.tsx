'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Star, 
  Trash2, 
  Plus, 
  Minus,
  CheckCircle,
  Truck,
  Layers,
  Sparkles
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: 'seeds' | 'fertilizer' | 'pesticide' | 'tools';
  price: number;
  rating: number;
  reviewsCount: number;
  distanceKm: number;
  brand: string;
  image: string;
  vendorName: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Basmati Rice Seed - Pusa 1121 (High Yield)',
    category: 'seeds',
    price: 1200,
    rating: 4.8,
    reviewsCount: 64,
    distanceKm: 4.2,
    brand: 'Nuziveedu Seeds',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Indore Agri Seeds Center'
  },
  {
    id: 'prod-2',
    name: 'Bio-NPK Organic Bacterial Fertilizer',
    category: 'fertilizer',
    price: 450,
    rating: 4.7,
    reviewsCount: 88,
    distanceKm: 2.8,
    brand: 'IFFCO Organic',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Narmada Bio-Inputs'
  },
  {
    id: 'prod-3',
    name: 'Neem Shield - Cold Pressed Spray (1L)',
    category: 'pesticide',
    price: 320,
    rating: 4.6,
    reviewsCount: 112,
    distanceKm: 6.5,
    brand: 'EcoAgro Solutions',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Malwa Crop Care'
  },
  {
    id: 'prod-4',
    name: 'Premium Agricultural Sowing Spade',
    category: 'tools',
    price: 550,
    rating: 4.9,
    reviewsCount: 45,
    distanceKm: 1.5,
    brand: 'Tata Agrico',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Jai Kisaan Tool Traders'
  },
  {
    id: 'prod-5',
    name: 'Hybrid Tomato Seeds (Shakti F1)',
    category: 'seeds',
    price: 350,
    rating: 4.7,
    reviewsCount: 38,
    distanceKm: 9.1,
    brand: 'Seminis Seeds',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=150&h=150&q=80',
    vendorName: 'Indore Agri Seeds Center'
  }
];

interface CartItem {
  product: Product;
  quantity: number;
}

const VendorMarketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [distanceLimit, setDistanceLimit] = useState<number>(15);
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = MOCK_PRODUCTS.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          prod.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    const matchesDistance = prod.distanceKm <= distanceLimit;
    return matchesSearch && matchesCategory && matchesDistance;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, val: number) => {
    setCart(prev => 
      prev.map(item => {
        if (item.product.id === productId) {
          const nextQty = item.quantity + val;
          return nextQty > 0 ? { ...item, quantity: nextQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = cartTotal > 0 ? 80 : 0;
  const grandTotal = cartTotal + shippingFee;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="h-7 w-7 text-green-600 animate-pulse" />
            Local Input Vendor Marketplace
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Purchase high-yield seeds, bio-fertilizers, and tools directly from verified suppliers near your farm.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column: Products Directory & Search */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white p-5 space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Search input */}
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products, brands, or tools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9.5 pr-4 py-2.5 text-xs focus:outline-none focus:border-green-500 focus:bg-white transition-all shadow-inner"
                />
              </div>

              {/* Distance filter */}
              <div className="space-y-1.5 flex flex-col justify-center">
                <div className="flex justify-between text-[10px] font-bold text-gray-700">
                  <span>Vendor Distance</span>
                  <span>Within {distanceLimit} km</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="30" 
                  value={distanceLimit} 
                  onChange={(e) => setDistanceLimit(Number(e.target.value))}
                  className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
              </div>
            </div>

            {/* Category selection */}
            <div className="flex gap-2 overflow-x-auto pb-1 border-t border-gray-50 pt-3.5">
              {['all', 'seeds', 'fertilizer', 'pesticide', 'tools'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-bold px-4 py-1.5 rounded-xl border capitalize shrink-0 transition-all ${
                    activeCategory === cat
                      ? 'bg-green-600 text-white border-green-600 shadow'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Card>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {filteredProducts.map((prod) => (
              <Card 
                key={prod.id}
                className="border border-gray-100 shadow-sm rounded-2xl bg-white overflow-hidden p-4 flex gap-4 hover:border-green-200 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="h-20 w-20 rounded-xl bg-gray-150 shrink-0 overflow-hidden relative border border-gray-100">
                  <img src={prod.image} alt={prod.name} className="h-full w-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide truncate max-w-[120px]">
                        {prod.brand}
                      </span>
                      <span className="text-[9px] text-gray-500 font-medium shrink-0 flex items-center gap-0.5">
                        <MapPin className="h-3 w-3 text-gray-400" /> {prod.distanceKm} km
                      </span>
                    </div>
                    <h3 className="font-bold text-xs text-gray-800 leading-snug mt-1 line-clamp-2">
                      {prod.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-3 border-t border-gray-50 pt-2 shrink-0">
                    <span className="text-sm font-bold text-gray-900">₹{prod.price}</span>
                    <Button 
                      size="sm" 
                      className="bg-green-600 hover:bg-green-700 text-white text-[10px] h-7 px-3 rounded-lg font-bold"
                      onClick={() => addToCart(prod)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {filteredProducts.length === 0 && (
              <div className="md:col-span-2 py-16 text-center text-xs text-gray-400 bg-white border border-gray-100 rounded-2xl shadow-sm">
                No agricultural inputs found matching current search or distance criteria.
              </div>
            )}
          </div>
        </div>

        {/* Right column: Cart Workspace */}
        <div className="space-y-6">
          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white flex flex-col h-[480px]">
            <CardHeader className="border-b border-gray-100 p-5 flex flex-row items-center justify-between shrink-0">
              <CardTitle className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                <ShoppingBag className="h-4.5 w-4.5 text-green-600" />
                Your Shopping Cart ({cart.length})
              </CardTitle>
            </CardHeader>
            
            {/* Scrollable list */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="p-3 border border-gray-55/35 border-gray-50 rounded-xl flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-grow">
                    <h4 className="font-bold text-xs text-gray-800 truncate">{item.product.name}</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">₹{item.product.price} × {item.quantity}</p>
                  </div>
                  
                  {/* Quantity adjustments */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button 
                      onClick={() => updateQuantity(item.product.id, -1)}
                      className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-xs font-bold text-gray-800 w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, 1)}
                      className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors ml-2"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {cart.length === 0 && (
                <div className="py-24 text-center text-xs text-gray-400">
                  Cart is empty. Add input items.
                </div>
              )}
            </div>

            {/* Total Billing */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-100 bg-gray-55/20 bg-gray-50 shrink-0">
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-gray-800">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charges:</span>
                    <span className="font-semibold text-gray-800">₹{shippingFee}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-100 pt-2 font-bold text-sm text-gray-900">
                    <span>Total Bill:</span>
                    <span className="text-green-800">₹{grandTotal}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl shadow-md mt-4 text-xs"
                  onClick={() => {
                    alert(`Order placed successfully! Cash on Delivery confirmed.`);
                    setCart([]);
                  }}
                >
                  Confirm Order (Cash on Delivery)
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VendorMarketplace;
