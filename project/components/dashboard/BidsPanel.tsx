'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Bid } from '@/contexts/AppContext';
import { Package, Calendar, DollarSign } from 'lucide-react';

interface BidsPanelProps {
  bids: Bid[];
}

const BidsPanel: React.FC<BidsPanelProps> = ({ bids }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (bids.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Bids</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <Package className="mx-auto h-12 w-12 mb-2" />
            <p>No bids placed yet</p>
            <p className="text-sm">Start bidding on crops to see them here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Bids ({bids.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {bids.map((bid) => (
            <Card key={bid.id} className="border border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">Listing #{bid.listingId}</h3>
                    <p className="text-sm text-gray-600">to {bid.dealerName}</p>
                  </div>
                  <Badge className={getStatusColor(bid.status)}>
                    {bid.status}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    ₹{bid.amount.toLocaleString()} per unit
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Package className="h-4 w-4 mr-2" />
                    {bid.quantity} units
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(bid.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {bid.message && (
                  <div className="bg-gray-50 p-3 rounded mb-3">
                    <p className="text-sm font-medium mb-1">Your Message:</p>
                    <p className="text-sm text-gray-600">{bid.message}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="font-semibold">
                    Total: ₹{(bid.amount * bid.quantity).toLocaleString()}
                  </div>
                  
                  <div className="flex space-x-2">
                    {bid.status === 'pending' && (
                      <Button variant="outline" size="sm">
                        Withdraw Bid
                      </Button>
                    )}
                    {bid.status === 'accepted' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        Proceed to Payment
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default BidsPanel;