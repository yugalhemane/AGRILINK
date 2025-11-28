'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApp, type Listing } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface BidModalProps {
  listing: Listing;
  isOpen: boolean;
  onClose: () => void;
}

const BidModal: React.FC<BidModalProps> = ({ listing, isOpen, onClose }) => {
  const { placeBid } = useApp();
  const { user } = useAuth();
  const [bidData, setBidData] = useState({
    amount: listing.pricePerUnit,
    quantity: listing.quantity,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      placeBid({
        listingId: listing.id,
        dealerId: user!.id,
        dealerName: user!.name,
        amount: bidData.amount,
        quantity: bidData.quantity,
        message: bidData.message,
        status: 'pending'
      });

      toast.success('Bid placed successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to place bid');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalAmount = bidData.amount * bidData.quantity;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Place Bid</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Listing Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold">{listing.cropType} {listing.variety}</h3>
            <p className="text-sm text-gray-600">by {listing.farmerName}</p>
            <p className="text-sm text-gray-600">Available: {listing.quantity} {listing.unit}</p>
            <p className="text-sm text-gray-600">Listed Price: ₹{listing.pricePerUnit} per {listing.unit}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Your Price (₹ per {listing.unit})</Label>
                <Input
                  id="amount"
                  type="number"
                  value={bidData.amount}
                  onChange={(e) => setBidData(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                  min="1"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity ({listing.unit})</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={bidData.quantity}
                  onChange={(e) => setBidData(prev => ({ ...prev, quantity: parseFloat(e.target.value) || 0 }))}
                  min="1"
                  max={listing.quantity}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                value={bidData.message}
                onChange={(e) => setBidData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Add a note to the farmer..."
                rows={3}
              />
            </div>

            {/* Total */}
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="flex justify-between font-semibold">
                <span>Total Amount:</span>
                <span className="text-green-600">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? 'Placing Bid...' : 'Place Bid'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BidModal;