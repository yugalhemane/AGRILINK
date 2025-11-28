"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Truck,
  MapPin,
  Clock,
  Package,
  Phone,
  Star,
  Navigation,
} from "lucide-react";
import { toast } from "sonner";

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
  status: "pending" | "assigned" | "picked_up" | "in_transit" | "delivered";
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
    id: "1",
    orderId: "ORD001",
    cropType: "Wheat",
    quantity: 50,
    unit: "quintals",
    pickupLocation: "Ludhiana, Punjab",
    deliveryLocation: "Delhi, India",
    pickupDate: "2024-01-25",
    deliveryDate: "2024-01-26",
    status: "in_transit",
    transporterName: "Punjab Logistics",
    vehicleNumber: "PB-01-AB-1234",
    driverName: "Harpreet Singh",
    driverPhone: "+91-9876543210",
    cost: 8500,
    trackingId: "TRK123456789",
  },
  {
    id: "2",
    orderId: "ORD002",
    cropType: "Rice",
    quantity: 25,
    unit: "quintals",
    pickupLocation: "Amritsar, Punjab",
    deliveryLocation: "Mumbai, Maharashtra",
    pickupDate: "2024-01-28",
    deliveryDate: "2024-01-30",
    status: "assigned",
    transporterName: "Express Transport",
    vehicleNumber: "MH-12-CD-5678",
    driverName: "Rajesh Sharma",
    driverPhone: "+91-9876543211",
    cost: 12000,
    trackingId: "TRK123456790",
  },
];

const mockTransporters: Transporter[] = [
  {
    id: "1",
    name: "Punjab Logistics",
    rating: 4.8,
    vehicleType: "Truck",
    capacity: "10 tons",
    pricePerKm: 15,
    phone: "+91-9876543210",
    verified: true,
  },
  {
    id: "2",
    name: "Express Transport",
    rating: 4.6,
    vehicleType: "Mini Truck",
    capacity: "5 tons",
    pricePerKm: 12,
    phone: "+91-9876543211",
    verified: true,
  },
  {
    id: "3",
    name: "Fast Delivery",
    rating: 4.4,
    vehicleType: "Truck",
    capacity: "15 tons",
    pricePerKm: 18,
    phone: "+91-9876543212",
    verified: false,
  },
];

const LogisticsPanel = () => {
  const [logisticsRequests, setLogisticsRequests] = useState(
    mockLogisticsRequests
  );
  const [transporters, setTransporters] = useState(mockTransporters);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedRequest, setSelectedRequest] =
    useState<LogisticsRequest | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "in_transit":
        return "bg-blue-100 text-blue-800";
      case "picked_up":
        return "bg-purple-100 text-purple-800";
      case "assigned":
        return "bg-amber-100 text-amber-800";
      case "pending":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <Package className="h-4 w-4" />;
      case "in_transit":
        return <Truck className="h-4 w-4" />;
      case "picked_up":
        return <Navigation className="h-4 w-4" />;
      case "assigned":
        return <Clock className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const bookLogistics = () => {
    toast.success("Logistics booking request submitted successfully!");
    setShowBookingForm(false);
  };

  const trackShipment = (trackingId: string) => {
    toast.info(`Tracking shipment: ${trackingId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Logistics & Transportation
          </h2>
          <p className="text-gray-600">
            Manage your crop transportation and delivery
          </p>
        </div>
        <Button
          onClick={() => setShowBookingForm(true)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Truck className="mr-2 h-4 w-4" />
          Book Transportation
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Truck className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">8</p>
              <p className="text-sm text-gray-600">Total Shipments</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Navigation className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-gray-600">In Transit</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Package className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">5</p>
              <p className="text-sm text-gray-600">Delivered</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-amber-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Shipments */}
        <Card>
          <CardHeader>
            <CardTitle>Active Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {logisticsRequests.map((request) => (
                <Card
                  key={request.id}
                  className="border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedRequest(request)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{request.cropType}</h3>
                        <p className="text-sm text-gray-600">
                          {request.quantity} {request.unit}
                        </p>
                        <p className="text-sm text-gray-600">
                          Order: {request.orderId}
                        </p>
                      </div>
                      <Badge className={getStatusColor(request.status)}>
                        {getStatusIcon(request.status)}
                        <span className="ml-1">
                          {request.status.replace("_", " ")}
                        </span>
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {request.pickupLocation} → {request.deliveryLocation}
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <Truck className="h-4 w-4 mr-2" />
                        {request.transporterName} - {request.vehicleNumber}
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 mr-2" />
                        {request.driverName} - {request.driverPhone}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm">
                        <span className="text-gray-600">Cost: </span>
                        <span className="font-semibold">
                          ₹{request.cost.toLocaleString()}
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          trackShipment(request.trackingId);
                        }}
                      >
                        Track
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Transporters */}
        <Card>
          <CardHeader>
            <CardTitle>Available Transporters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transporters.map((transporter) => (
                <Card key={transporter.id} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{transporter.name}</h3>
                          {transporter.verified && (
                            <Badge className="bg-green-100 text-green-800 text-xs">
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 mb-2">
                          <Star className="h-4 w-4 text-amber-500 fill-current" />
                          <span className="text-sm font-medium">
                            {transporter.rating}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">
                          ₹{transporter.pricePerKm}/km
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1 mb-3 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Truck className="h-4 w-4 mr-2" />
                        {transporter.vehicleType} - {transporter.capacity}
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {transporter.phone}
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="w-full">
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipment Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>
                Shipment Details - {selectedRequest.trackingId}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Crop Type
                  </Label>
                  <p className="font-semibold">{selectedRequest.cropType}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Quantity
                  </Label>
                  <p className="font-semibold">
                    {selectedRequest.quantity} {selectedRequest.unit}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Pickup Date
                  </Label>
                  <p className="font-semibold">
                    {new Date(selectedRequest.pickupDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Delivery Date
                  </Label>
                  <p className="font-semibold">
                    {new Date(
                      selectedRequest.deliveryDate
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-600">
                  Route
                </Label>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-green-600" />
                  <span>{selectedRequest.pickupLocation}</span>
                  <span className="text-gray-400">→</span>
                  <MapPin className="h-4 w-4 text-red-600" />
                  <span>{selectedRequest.deliveryLocation}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Transporter
                  </Label>
                  <p className="font-semibold">
                    {selectedRequest.transporterName}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Vehicle Number
                  </Label>
                  <p className="font-semibold">
                    {selectedRequest.vehicleNumber}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Driver
                  </Label>
                  <p className="font-semibold">{selectedRequest.driverName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Driver Phone
                  </Label>
                  <p className="font-semibold">{selectedRequest.driverPhone}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Status
                  </Label>
                  <Badge className={getStatusColor(selectedRequest.status)}>
                    {getStatusIcon(selectedRequest.status)}
                    <span className="ml-1">
                      {selectedRequest.status.replace("_", " ")}
                    </span>
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">
                    Total Cost
                  </Label>
                  <p className="text-lg font-bold text-green-600">
                    ₹{selectedRequest.cost.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedRequest(null)}
                  className="flex-1 w-full"
                >
                  Close
                </Button>
                <Button
                  onClick={() => trackShipment(selectedRequest.trackingId)}
                  className="flex-1 w-full bg-green-600 hover:bg-green-700"
                >
                  Track Live
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Book Transportation Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Book Transportation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Select Order</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an order" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Wheat - 50 quintals</SelectItem>
                    <SelectItem value="2">Rice - 25 quintals</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Pickup Location</Label>
                <Input placeholder="Enter pickup address" />
              </div>

              <div className="space-y-2">
                <Label>Delivery Location</Label>
                <Input placeholder="Enter delivery address" />
              </div>

              <div className="space-y-2">
                <Label>Preferred Pickup Date</Label>
                <Input type="date" />
              </div>

              <div className="space-y-2">
                <Label>Select Transporter</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose transporter" />
                  </SelectTrigger>
                  <SelectContent>
                    {transporters.map((transporter) => (
                      <SelectItem key={transporter.id} value={transporter.id}>
                        {transporter.name} - ₹{transporter.pricePerKm}/km
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={bookLogistics}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Book Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default LogisticsPanel;
