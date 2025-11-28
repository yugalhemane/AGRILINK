"use client";

import React from "react";
import { useApp } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import StatsCards from "./StatsCards";
import ListingForm from "./ListingForm";
import ListingsGrid from "./ListingsGrid";
import MessagesPanel from "./MessagesPanel";
import NotificationsPanel from "./NotificationsPanel";
import ProfileSettings from "./ProfileSettings";
import QualityAssurance from "./QualityAssurance";
import PaymentsPanel from "./PaymentsPanel";
import LogisticsPanel from "./LogisticsPanel";

interface FarmerDashboardProps {
  currentPage: string;
}

const FarmerDashboard: React.FC<FarmerDashboardProps> = ({ currentPage }) => {
  const { listings } = useApp();
  const { user } = useAuth();

  const myListings = listings.filter(
    (listing) => listing.farmerId === user?.id
  );
  const activeListings = myListings.filter(
    (listing) => listing.status === "active"
  );
  const soldListings = myListings.filter(
    (listing) => listing.status === "sold"
  );

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <StatsCards
              stats={[
                {
                  label: "Active Listings",
                  value: activeListings.length,
                  color: "green",
                },
                {
                  label: "Total Listings",
                  value: myListings.length,
                  color: "blue",
                },
                {
                  label: "Sold Items",
                  value: soldListings.length,
                  color: "amber",
                },
                { label: "Total Revenue", value: "₹2,45,000", color: "purple" },
              ]}
            />
            <div className="grid lg:grid-cols-2 gap-6">
              <ListingsGrid
                listings={myListings.slice(0, 4)}
                title="Recent Listings"
              />
              <div className="space-y-6">
                <MessagesPanel />
                <NotificationsPanel />
              </div>
            </div>
          </div>
        );

      case "my-listings":
        return (
          <ListingsGrid listings={myListings} title="My Listings" showActions />
        );

      case "create-listing":
        return <ListingForm />;

      case "quality-assurance":
        return <QualityAssurance />;

      case "payments":
        return <PaymentsPanel />;

      case "logistics":
        return <LogisticsPanel />;

      case "notifications":
        return <NotificationsPanel fullView />;

      case "messages":
        return <MessagesPanel fullView />;

      case "profile":
        return <ProfileSettings />;

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
      {renderPage()}
    </div>
  );
};

export default FarmerDashboard;
