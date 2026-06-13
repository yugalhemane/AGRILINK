'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Bid } from '@/contexts/AppContext';
import { Package, Calendar, DollarSign, Clock, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface BidsPanelProps {
  bids: Bid[];
}

const BidsPanel: React.FC<BidsPanelProps> = ({ bids }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'accepted': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'rejected': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-3.5 w-3.5 text-amber-400" />;
      case 'accepted': return <CheckCircle className="h-3.5 w-3.5 text-[#68dba9]" />;
      case 'rejected': return <AlertTriangle className="h-3.5 w-3.5 text-red-400" />;
      default: return null;
    }
  };

  const getBorderColor = (status: string) => {
    switch (status) {
      case 'pending': return 'border-l-amber-500/50';
      case 'accepted': return 'border-l-[#68dba9]';
      case 'rejected': return 'border-l-red-500/50';
      default: return 'border-l-outline-variant';
    }
  };

  const handleWithdraw = (bidId: string) => {
    toast.success('Bid withdrawn successfully.');
  };

  const handlePayment = (bid: Bid) => {
    toast.success(`Redirecting to Escrow gateway for Transaction ID: TXN-${bid.id}...`);
  };

  if (bids.length === 0) {
    return (
      <div className="glass-card p-12 rounded-3xl border border-outline-variant/20 text-center animate-fadeIn">
        <Package className="mx-auto h-12 w-12 text-on-surface-variant mb-4 opacity-50" />
        <h3 className="font-outfit font-bold text-lg text-white mb-1">No Bids Placed</h3>
        <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
          You have not placed any bids on the marketplace yet. Explore trade lots to place bids.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-outfit text-2xl font-extrabold text-white">Negotiation & Bid Rooms</h2>
          <p className="text-xs text-on-surface-variant font-inter mt-0.5">
            Monitor, counter, or settle active price negotiations for listed crop commodities
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bids.map((bid) => (
          <div 
            key={bid.id} 
            className={`glass-card rounded-2xl overflow-hidden border border-outline-variant/20 border-l-4 ${getBorderColor(bid.status)} bg-surface-container-low/40 p-5 flex flex-col justify-between hover:shadow-md hover:shadow-black/10 transition-all duration-300`}
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-outfit font-bold text-base text-white">Bid Room #{bid.id}</h3>
                  <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">CROP ORDER: Lot #{bid.listingId}</p>
                </div>
                <Badge className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold flex items-center gap-1.5 ${getStatusColor(bid.status)}`}>
                  {getStatusIcon(bid.status)}
                  {bid.status}
                </Badge>
              </div>

              {/* Stats telemetry */}
              <div className="grid grid-cols-2 gap-3 mb-4 font-inter text-xs">
                <div className="bg-background/40 p-2.5 rounded-xl border border-outline-variant/10">
                  <span className="text-[10px] text-on-surface-variant block mb-0.5 font-medium">Bidded Rate</span>
                  <span className="font-bold text-white flex items-center gap-0.5">
                    ₹{bid.amount.toLocaleString()} <span className="font-normal text-on-surface-variant">/q</span>
                  </span>
                </div>
                <div className="bg-background/40 p-2.5 rounded-xl border border-outline-variant/10">
                  <span className="text-[10px] text-on-surface-variant block mb-0.5 font-medium">Ordered Volume</span>
                  <span className="font-bold text-white">{bid.quantity} units</span>
                </div>
              </div>

              <div className="space-y-2 mb-4 font-inter text-xs text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-on-surface-variant" />
                  <span>Placed On: <strong className="text-white">{new Date(bid.createdAt).toLocaleDateString()}</strong></span>
                </div>
              </div>

              {bid.message && (
                <div className="bg-surface-container/60 p-3 rounded-xl border border-outline-variant/10 mb-4 text-xs font-inter leading-relaxed">
                  <p className="font-bold text-white mb-1">Negotiation Memo:</p>
                  <p className="text-on-surface-variant">"{bid.message}"</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10 mt-auto font-inter">
              <div>
                <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-wider">Total Contract Value</p>
                <p className="text-base font-extrabold text-[#7dffa2] mt-0.5">
                  ₹{(bid.amount * bid.quantity).toLocaleString()}
                </p>
              </div>
              
              <div className="flex space-x-2">
                {bid.status === 'pending' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-outline-variant/20 hover:border-red-500/30 hover:bg-red-500/5 text-on-surface hover:text-red-400 rounded-xl text-xs font-bold"
                    onClick={() => handleWithdraw(bid.id)}
                  >
                    Withdraw Bid
                  </Button>
                )}
                {bid.status === 'accepted' && (
                  <Button 
                    size="sm" 
                    className="bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl text-xs flex items-center gap-1 shadow-lg shadow-[#68dba9]/10"
                    onClick={() => handlePayment(bid)}
                  >
                    Escrow Pay
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BidsPanel;