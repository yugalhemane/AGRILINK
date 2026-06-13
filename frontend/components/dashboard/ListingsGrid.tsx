'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp, type Listing } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { MapPin, Calendar, Package, Edit, Trash2, Eye, MessageSquare, Star } from 'lucide-react';
import { toast } from 'sonner';
import BidModal from './BidModal';

interface ListingsGridProps {
  listings: Listing[];
  title: string;
  showActions?: boolean;
}

const ListingsGrid: React.FC<ListingsGridProps> = ({ listings, title, showActions = false }) => {
  const { deleteListing } = useApp();
  const { user } = useAuth();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'sold': return 'bg-on-surface-variant/15 text-on-surface-variant border border-outline-variant/20';
      case 'reserved': return 'bg-[#c0c1ff]/15 text-[#c0c1ff] border border-[#c0c1ff]/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const handleDelete = (listingId: string) => {
    deleteListing(listingId);
    toast.success('Listing deleted successfully');
  };

  const handleContact = (listing: Listing) => {
    toast.info(`Contacting ${listing.farmerName} regarding ${listing.cropType}...`);
  };

  if (listings.length === 0) {
    return (
      <div className="glass-card p-12 rounded-3xl border border-outline-variant/20 text-center">
        <Package className="mx-auto h-12 w-12 text-on-surface-variant mb-4 opacity-50" />
        <h3 className="font-outfit font-bold text-lg text-white mb-1">No Listings Found</h3>
        <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
          No crop listings match the chosen filters. Try modifying your criteria.
        </p>
      </div>
    );
  }

  // Helper to get crop images if missing
  const getCropImage = (cropType: string) => {
    const type = cropType.toLowerCase();
    if (type.includes('wheat')) {
      return 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400';
    } else if (type.includes('soy')) {
      return 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400';
    } else if (type.includes('corn') || type.includes('maize')) {
      return 'https://images.unsplash.com/photo-1551754625-70c260ec312d?auto=format&fit=crop&q=80&w=400';
    } else if (type.includes('rice') || type.includes('paddy')) {
      return 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=400';
  };

  return (
    <>
      <div className="space-y-4 w-full">
        <div className="flex items-center justify-between">
          <h2 className="font-outfit text-xl font-bold text-white">{title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
          {listings.map((listing) => (
            <div 
              key={listing.id} 
              className="glass-card rounded-2xl overflow-hidden border border-outline-variant/20 hover:border-[#68dba9]/30 hover:shadow-lg hover:shadow-[#68dba9]/5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-44 overflow-hidden shrink-0">
                <img
                  src={listing.images?.[0] || getCropImage(listing.cropType)}
                  alt={listing.cropType}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-0 pointer-events-none" />
                
                {/* Grade Badge */}
                <div className="absolute top-3 left-3 flex gap-2 z-10">
                  <span className="px-2 py-0.5 bg-background/80 backdrop-blur-md rounded text-[#68dba9] text-[10px] font-bold border border-[#68dba9]/20 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-[#68dba9] text-[#68dba9]" />
                    {listing.grade ? `Grade ${listing.grade}` : '92.4 Score'}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <Badge className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-md ${getStatusColor(listing.status)}`}>
                    {listing.status}
                  </Badge>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end z-10">
                  <div className="min-w-0 pr-2">
                    <h4 className="font-outfit font-bold text-lg text-white truncate leading-tight">
                      {listing.cropType}
                    </h4>
                    <div className="flex items-center gap-1 text-[10px] text-on-surface-variant font-inter mt-0.5">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{listing.location}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[9px] text-on-surface-variant uppercase tracking-wider font-bold">
                      Spot Price
                    </div>
                    <div className="text-lg font-outfit font-extrabold text-[#7dffa2] leading-none">
                      ₹{listing.pricePerUnit.toLocaleString()}
                      <span className="text-[10px] font-normal text-on-surface-variant font-inter">/{listing.unit}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 flex flex-col justify-between flex-grow">
                {/* Details Grid */}
                <div className="grid grid-cols-3 gap-2 mb-5 font-inter">
                  <div className="bg-surface-container-low/40 rounded-xl p-2 text-center border border-outline-variant/10">
                    <div className="text-[10px] text-on-surface-variant font-medium">Volume</div>
                    <div className="font-bold text-xs text-white mt-0.5 truncate">{listing.quantity} {listing.unit}</div>
                  </div>
                  <div className="bg-surface-container-low/40 rounded-xl p-2 text-center border border-outline-variant/10">
                    <div className="text-[10px] text-on-surface-variant font-medium">Moisture</div>
                    <div className="font-bold text-xs text-white mt-0.5 truncate">11.4%</div>
                  </div>
                  <div className="bg-surface-container-low/40 rounded-xl p-2 text-center border border-outline-variant/10">
                    <div className="text-[10px] text-on-surface-variant font-medium">Shipping</div>
                    <div className="font-bold text-xs text-white mt-0.5 truncate">7 Days</div>
                  </div>
                </div>

                {/* Farmer Info */}
                <div className="flex items-center justify-between text-xs text-on-surface-variant font-inter border-t border-outline-variant/10 pt-3.5 mb-4">
                  <span>Farmer: <strong className="text-white">{listing.farmerName}</strong></span>
                  {listing.harvestDate && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(listing.harvestDate).toLocaleDateString()}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {user?.role === 'farmer' && listing.farmerId === user.id && showActions && (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 bg-surface-container-high/40 hover:bg-surface-container-high border-outline-variant/20 hover:border-outline-variant/40 text-white rounded-xl text-xs h-10 font-bold"
                      >
                        <Edit className="h-4 w-4 mr-1.5 text-[#68dba9]" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-red-500/20 hover:border-red-500/40 bg-red-500/5 hover:bg-red-500/10 text-red-400 rounded-xl h-10 px-3.5"
                        onClick={() => handleDelete(listing.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}

                  {user?.role === 'dealer' && (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="flex-1 bg-surface-container-high/40 hover:bg-surface-container-high border-outline-variant/20 hover:border-[#68dba9]/30 text-white rounded-xl text-xs h-10 font-bold"
                        onClick={() => handleContact(listing)}
                      >
                        <MessageSquare className="h-4 w-4 mr-1.5 text-[#68dba9]" />
                        Contact
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl text-xs h-10 shadow-lg shadow-[#68dba9]/10"
                        onClick={() => setSelectedListing(listing)}
                      >
                        Place Bid
                      </Button>
                    </>
                  )}

                  {user?.role === 'admin' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 bg-surface-container-high/40 hover:bg-surface-container-high border-outline-variant/20 hover:border-outline-variant/40 text-white rounded-xl text-xs h-10 font-bold"
                    >
                      <Eye className="h-4 w-4 mr-1.5 text-[#68dba9]" />
                      Audit Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Add harvest Facility card if Dealer */}
          {user?.role === 'dealer' && (
            <div className="glass-card rounded-2xl overflow-hidden border-2 border-dashed border-outline-variant/20 flex flex-col items-center justify-center p-6 text-center min-h-[360px] group hover:border-[#68dba9]/40 transition-colors duration-300">
              <div className="w-14 h-14 rounded-full bg-surface-container-low/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                <MapPin className="h-6 w-6 text-on-surface-variant" />
              </div>
              <h4 className="font-outfit font-bold text-white text-base mb-1">Add Procurement Point</h4>
              <p className="text-xs text-on-surface-variant font-inter max-w-xs mb-5 leading-relaxed">
                Register a new processing plant or silos network location to unlock hyper-local sourcing algorithms.
              </p>
              <button 
                onClick={() => toast.info('Navigating to Facility Registration...')}
                className="px-4 py-2 border border-[#68dba9]/30 hover:border-[#68dba9] text-[#68dba9] rounded-xl text-xs font-bold transition-colors"
              >
                Register Location
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedListing && (
        <BidModal
          listing={selectedListing}
          isOpen={!!selectedListing}
          onClose={() => setSelectedListing(null)}
        />
      )}
    </>
  );
};

export default ListingsGrid;