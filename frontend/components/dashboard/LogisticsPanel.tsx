'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Truck, MapPin, Clock, Package, Phone, Star, Navigation, AlertTriangle, CheckCircle, ArrowRight, ShieldCheck, Play } from 'lucide-react';
import { toast } from 'sonner';

interface LogisticsRequest {
  id: string;
  orderId: string;
  cropType: string;
  quantity: number;
  unit: string;
  pickupLocation: string;
  deliveryLocation: string;
  pickupDate: string;
  deliveryDate: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered';
  transporterName: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  cost: number;
  trackingId: string;
}

interface Transporter {
  id: string;
  name: string;
  rating: number;
  vehicleType: string;
  capacity: string;
  pricePerKm: number;
  phone: string;
  verified: boolean;
}

const mockLogisticsRequests: LogisticsRequest[] = [
  {
    id: '1',
    orderId: 'ORD001',
    cropType: 'Wheat',
    quantity: 50,
    unit: 'quintals',
    pickupLocation: 'Ludhiana, Punjab',
    deliveryLocation: 'Delhi, India',
    pickupDate: '2024-01-25',
    deliveryDate: '2024-01-26',
    status: 'in_transit',
    transporterName: 'Punjab Logistics',
    vehicleNumber: 'PB-01-AB-1234',
    driverName: 'Harpreet Singh',
    driverPhone: '+91-9876543210',
    cost: 8500,
    trackingId: 'TRK123456789'
  },
  {
    id: '2',
    orderId: 'ORD002',
    cropType: 'Rice',
    quantity: 25,
    unit: 'quintals',
    pickupLocation: 'Amritsar, Punjab',
    deliveryLocation: 'Mumbai, Maharashtra',
    pickupDate: '2024-01-28',
    deliveryDate: '2024-01-30',
    status: 'assigned',
    transporterName: 'Express Transport',
    vehicleNumber: 'MH-12-CD-5678',
    driverName: 'Rajesh Sharma',
    driverPhone: '+91-9876543211',
    cost: 12000,
    trackingId: 'TRK123456790'
  }
];

const mockTransporters: Transporter[] = [
  {
    id: '1',
    name: 'Punjab Logistics',
    rating: 4.8,
    vehicleType: 'Truck',
    capacity: '10 tons',
    pricePerKm: 15,
    phone: '+91-9876543210',
    verified: true
  },
  {
    id: '2',
    name: 'Express Transport',
    rating: 4.6,
    vehicleType: 'Mini Truck',
    capacity: '5 tons',
    pricePerKm: 12,
    phone: '+91-9876543211',
    verified: true
  },
  {
    id: '3',
    name: 'Fast Delivery',
    rating: 4.4,
    vehicleType: 'Truck',
    capacity: '15 tons',
    pricePerKm: 18,
    phone: '+91-9876543212',
    verified: false
  }
];

const LogisticsPanel = () => {
  const [logisticsRequests, setLogisticsRequests] = useState(mockLogisticsRequests);
  const [transporters, setTransporters] = useState(mockTransporters);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<LogisticsRequest | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'in_transit': return 'bg-[#7dffa2]/10 text-[#7dffa2] border border-[#7dffa2]/20';
      case 'picked_up': return 'bg-[#c0c1ff]/10 text-[#c0c1ff] border border-[#c0c1ff]/20';
      case 'assigned': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'pending': return 'bg-on-surface-variant/10 text-on-surface-variant border border-outline-variant/25';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'in_transit': return <Truck className="h-3.5 w-3.5" />;
      case 'picked_up': return <Navigation className="h-3.5 w-3.5 animate-pulse" />;
      case 'assigned': return <Clock className="h-3.5 w-3.5" />;
      case 'pending': return <Clock className="h-3.5 w-3.5" />;
      default: return <Clock className="h-3.5 w-3.5" />;
    }
  };

  const bookLogistics = () => {
    toast.success('Logistics booking request submitted successfully!');
    setShowBookingForm(false);
  };

  const trackShipment = (trackingId: string) => {
    toast.info(`Querying dynamic telemetry tracker: ${trackingId}`);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-outfit text-3xl font-extrabold text-white">Logistics & Escrow Fleet</h2>
          <p className="text-sm text-on-surface-variant mt-1 font-inter">
            Monitor real-time bulk shipments, assign freight carriers, and release milestone funds.
          </p>
        </div>
        <button 
          onClick={() => setShowBookingForm(true)}
          className="px-5 py-2.5 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-inter font-bold rounded-xl shadow-lg shadow-[#68dba9]/10 hover:opacity-95 transition-all self-start sm:self-auto flex items-center gap-1.5 text-sm"
        >
          <Truck className="h-4 w-4" />
          Book Transportation
        </button>
      </div>

      {/* Stats Cards Dashboard telemetry */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Total Shipments</div>
          <div className="text-3xl font-outfit font-extrabold text-white">8</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <CheckCircle className="w-3.5 h-3.5" /> +2 since yesterday
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">In Transit</div>
          <div className="text-3xl font-outfit font-extrabold text-white">2</div>
          <div className="text-[10px] text-[#7dffa2] mt-1.5 flex items-center gap-0.5">
            <Truck className="w-3.5 h-3.5" /> Live telemetry active
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Delivered</div>
          <div className="text-3xl font-outfit font-extrabold text-white">5</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Escrow closed
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Pending Assignment</div>
          <div className="text-3xl font-outfit font-extrabold text-white">1</div>
          <div className="text-[10px] text-on-surface-variant mt-1.5">Awaiting bids</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Active Shipments Column */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-outfit font-bold text-lg text-white mb-2 flex items-center gap-2">
            <Truck className="h-5 w-5 text-[#68dba9]" />
            Active Sourced Shipments
          </h3>
          <div className="space-y-4">
            {logisticsRequests.map((request) => (
              <div 
                key={request.id} 
                className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5 cursor-pointer hover:border-[#68dba9]/30 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 flex flex-col justify-between"
                onClick={() => setSelectedRequest(request)}
              >
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="font-outfit font-bold text-base text-white">{request.cropType} Cargo</h4>
                      <p className="text-xs text-on-surface-variant font-inter mt-0.5">
                        Volume: <strong className="text-white">{request.quantity} {request.unit}</strong>
                      </p>
                      <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">LOT ID: {request.orderId}</p>
                    </div>
                    <Badge className={`px-2 py-0.5 rounded-md text-[9px] uppercase font-bold flex items-center gap-1.5 ${getStatusColor(request.status)}`}>
                      {getStatusIcon(request.status)}
                      {request.status.replace('_', ' ')}
                    </Badge>
                  </div>

                  {/* Route indicators */}
                  <div className="space-y-3 mb-4 font-inter text-xs text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#68dba9] shrink-0" />
                      <span className="truncate">Pickup: <strong className="text-white">{request.pickupLocation}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#ffb4ab] shrink-0" />
                      <span className="truncate">Delivery: <strong className="text-white">{request.deliveryLocation}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 pt-1.5 border-t border-outline-variant/10">
                      <Truck className="h-4 w-4 text-[#c0c1ff] shrink-0" />
                      <span className="truncate">{request.transporterName} • <strong className="font-mono text-white text-[11px]">{request.vehicleNumber}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                  <div className="text-xs font-inter text-on-surface-variant">
                    Freight Fee: <strong className="text-base text-[#7dffa2] font-outfit font-extrabold ml-1">₹{request.cost.toLocaleString()}</strong>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-outline-variant/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/10 text-white rounded-xl text-xs font-bold px-4"
                    onClick={(e) => {
                      e.stopPropagation();
                      trackShipment(request.trackingId);
                    }}
                  >
                    Track Live
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transporters Column */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-outfit font-bold text-lg text-white mb-2 flex items-center gap-2">
            <Star className="h-5 w-5 text-[#68dba9]" />
            Verified Freight Carriers
          </h3>
          <div className="space-y-4">
            {transporters.map((transporter) => (
              <div key={transporter.id} className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4 className="font-outfit font-bold text-sm text-white leading-tight">{transporter.name}</h4>
                        {transporter.verified && (
                          <span className="px-1.5 py-0.5 rounded bg-[#68dba9]/10 text-[#68dba9] text-[8px] font-bold uppercase tracking-wider border border-[#68dba9]/20">
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 font-inter text-xs text-on-surface-variant">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400 shrink-0" />
                        <span className="font-bold text-white mt-0.5">{transporter.rating} Rating</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-base font-outfit font-extrabold text-[#7dffa2]">₹{transporter.pricePerKm}/km</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 font-inter text-xs text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <Truck className="h-3.5 w-3.5 text-on-surface-variant" />
                      <span>{transporter.vehicleType} • Capacity: <strong className="text-white">{transporter.capacity}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-on-surface-variant" />
                      <span>Phone: <strong className="text-white">{transporter.phone}</strong></span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => toast.success(`Contacting ${transporter.name} to schedule dispatch...`)}
                  className="w-full bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/20 hover:border-[#68dba9]/30 text-white rounded-xl text-xs font-bold h-9 transition-all"
                >
                  Request Dispatch Offer
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shipment Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="glass-card w-full max-w-2xl border border-outline-variant/20 rounded-3xl overflow-hidden shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/10">
              <div>
                <h3 className="font-outfit font-bold text-xl text-white">Telemetry: {selectedRequest.trackingId}</h3>
                <p className="text-xs text-on-surface-variant font-mono mt-0.5">Freight Code: ORD-{selectedRequest.id}</p>
              </div>
              <Badge className={`px-2.5 py-0.5 rounded-md text-xs uppercase font-bold flex items-center gap-1.5 ${getStatusColor(selectedRequest.status)}`}>
                {getStatusIcon(selectedRequest.status)}
                {selectedRequest.status.replace('_', ' ')}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-inter">
              <div className="bg-surface-container-low/40 p-3 rounded-xl border border-outline-variant/10">
                <span className="text-on-surface-variant block mb-0.5 font-medium">Crop Commodity</span>
                <p className="font-bold text-white text-sm">{selectedRequest.cropType}</p>
              </div>
              <div className="bg-surface-container-low/40 p-3 rounded-xl border border-outline-variant/10">
                <span className="text-on-surface-variant block mb-0.5 font-medium">Shipment Weight</span>
                <p className="font-bold text-white text-sm">{selectedRequest.quantity} {selectedRequest.unit}</p>
              </div>
              <div className="bg-surface-container-low/40 p-3 rounded-xl border border-outline-variant/10">
                <span className="text-on-surface-variant block mb-0.5 font-medium">Dispatch Date</span>
                <p className="font-bold text-white text-sm">{new Date(selectedRequest.pickupDate).toLocaleDateString()}</p>
              </div>
              <div className="bg-surface-container-low/40 p-3 rounded-xl border border-outline-variant/10">
                <span className="text-on-surface-variant block mb-0.5 font-medium">Target Delivery ETA</span>
                <p className="font-bold text-white text-sm">{new Date(selectedRequest.deliveryDate).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="p-4 bg-surface-container-low/40 rounded-xl border border-outline-variant/10 space-y-3 font-inter text-xs">
              <Label className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">Cargo Sourcing Route</Label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-white">
                <div className="flex items-center gap-2 bg-background/40 px-3.5 py-2 rounded-xl border border-outline-variant/10 flex-1">
                  <MapPin className="h-4 w-4 text-[#68dba9]" />
                  <div>
                    <span className="text-[9px] text-on-surface-variant block font-medium">Pickup Depot</span>
                    <strong>{selectedRequest.pickupLocation}</strong>
                  </div>
                </div>
                <div className="text-center text-on-surface-variant shrink-0 font-bold hidden sm:block">
                  <ArrowRight className="h-4 w-4 mx-auto text-[#68dba9]" />
                </div>
                <div className="flex items-center gap-2 bg-background/40 px-3.5 py-2 rounded-xl border border-outline-variant/10 flex-1">
                  <MapPin className="h-4 w-4 text-[#ffb4ab]" />
                  <div>
                    <span className="text-[9px] text-on-surface-variant block font-medium">Destination Hub</span>
                    <strong>{selectedRequest.deliveryLocation}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-inter">
              <div>
                <Label className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1 block">Logistics Contractor</Label>
                <p className="font-bold text-white">{selectedRequest.transporterName}</p>
                <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">{selectedRequest.vehicleNumber}</p>
              </div>
              <div>
                <Label className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1 block">Freight Driver Details</Label>
                <p className="font-bold text-white">{selectedRequest.driverName}</p>
                <p className="text-[10px] text-on-surface-variant mt-0.5">{selectedRequest.driverPhone}</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#68dba9]/5 rounded-2xl border border-[#68dba9]/20">
              <div>
                <Label className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider block mb-0.5">Sourcing Transit Cost</Label>
                <p className="text-xl font-outfit font-extrabold text-[#7dffa2]">₹{selectedRequest.cost.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-inter text-[#68dba9] bg-[#68dba9]/10 px-3 py-1.5 rounded-xl border border-[#68dba9]/20">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Escrow Covered</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setSelectedRequest(null)}
                className="flex-1 border-outline-variant/20 hover:border-outline-variant/40 hover:bg-surface-container-high text-white rounded-xl font-bold h-11"
              >
                Close details
              </Button>
              <Button 
                onClick={() => trackShipment(selectedRequest.trackingId)}
                className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-11 shadow-lg shadow-[#68dba9]/10"
              >
                Track Live Telemetry
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Book Transportation Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="glass-card w-full max-w-md border border-outline-variant/20 rounded-3xl shadow-2xl p-6 space-y-5">
            <h3 className="font-outfit font-bold text-xl text-white pb-3 border-b border-outline-variant/10">
              Schedule Sourcing Transit
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Sourced Crop Order</Label>
                <Select>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 text-white rounded-xl text-xs font-inter">
                    <SelectValue placeholder="Select active buy order" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                    <SelectItem value="1">Premium Wheat - 50 quintals</SelectItem>
                    <SelectItem value="2">Organic Soybean - 25 quintals</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Pickup Location Depot</Label>
                <Input 
                  placeholder="Address or grain hub depot name" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Target Delivery Hub</Label>
                <Input 
                  placeholder="Address or dealer silos depot name" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Target Pickup Date</Label>
                <Input 
                  type="date" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Freight Carrier</Label>
                <Select>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 text-white rounded-xl text-xs font-inter">
                    <SelectValue placeholder="Choose dispatch carrier" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                    {transporters.map(transporter => (
                      <SelectItem key={transporter.id} value={transporter.id}>
                        {transporter.name} - ₹{transporter.pricePerKm}/km
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setShowBookingForm(false)}
                className="flex-1 border-outline-variant/20 hover:border-outline-variant/40 hover:bg-surface-container-high text-white rounded-xl font-bold h-11"
              >
                Cancel
              </Button>
              <Button 
                onClick={bookLogistics}
                className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-11 shadow-lg shadow-[#68dba9]/10"
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogisticsPanel;