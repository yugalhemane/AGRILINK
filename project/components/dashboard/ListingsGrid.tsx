"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp, type Listing } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  MapPin,
  Calendar,
  Package,
  Edit,
  Trash2,
  Eye,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import BidModal from "./BidModal";

interface ListingsGridProps {
  listings: Listing[];
  title: string;
  showActions?: boolean;
}

const ListingsGrid: React.FC<ListingsGridProps> = ({
  listings,
  title,
  showActions = false,
}) => {
  const { deleteListing } = useApp();
  const { user } = useAuth();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "sold":
        return "bg-gray-100 text-gray-800";
      case "reserved":
        return "bg-amber-100 text-amber-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleDelete = (listingId: string) => {
    deleteListing(listingId);
    toast.success("Listing deleted successfully");
  };

  const handleContact = (listing: Listing) => {
    // In real app, this would open messaging
    toast.info(`Contacting ${listing.farmerName}...`);
  };

  if (listings.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <Package className="mx-auto h-12 w-12 mb-2" />
            <p>No listings found</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {listings.map((listing) => (
              <Card
                key={listing.id}
                className="border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  {listing.images && listing.images[0] && (
                    <img
                      src={listing.images[0]}
                      alt={listing.cropType}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                  )}
                  <Badge
                    className={`absolute top-2 right-2 ${getStatusColor(
                      listing.status
                    )}`}
                  >
                    {listing.status}
                  </Badge>
                </div>

                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg">
                      {listing.cropType}
                    </h3>
                    {listing.variety && (
                      <p className="text-sm text-gray-600">{listing.variety}</p>
                    )}
                    <p className="text-sm text-gray-600">
                      by {listing.farmerName}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Package className="h-4 w-4 mr-2" />
                      {listing.quantity} {listing.unit}
                    </div>

                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {listing.location}
                    </div>

                    {listing.harvestDate && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        Harvested:{" "}
                        {new Date(listing.harvestDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t">
                    <div>
                      <p className="text-lg font-bold text-green-600">
                        ₹{listing.pricePerUnit.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        per {listing.unit}
                      </p>
                    </div>

                    {listing.grade && (
                      <Badge variant="outline">Grade {listing.grade}</Badge>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    {user?.role === "farmer" &&
                      listing.farmerId === user.id &&
                      showActions && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDelete(listing.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}

                    {user?.role === "dealer" && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleContact(listing)}
                        >
                          <MessageCircle className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => setSelectedListing(listing)}
                        >
                          Place Bid
                        </Button>
                      </>
                    )}

                    {user?.role === "admin" && (
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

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
