"use client";

import React from "react";
import { useApp } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import StatsCards from "./StatsCards";
import Marketplace from "./Marketplace";
import MessagesPanel from "./MessagesPanel";
import NotificationsPanel from "./NotificationsPanel";
import ProfileSettings from "./ProfileSettings";
import BidsPanel from "./BidsPanel";
import PaymentsPanel from "./PaymentsPanel";
import LogisticsPanel from "./LogisticsPanel";

interface DealerDashboardProps {
  currentPage: string;
}

const DealerDashboard: React.FC<DealerDashboardProps> = ({ currentPage }) => {
  const { listings, bids } = useApp();
  const { user } = useAuth();

  const myBids = bids.filter((bid) => bid.dealerId === user?.id);
  const pendingBids = myBids.filter((bid) => bid.status === "pending");
  const acceptedBids = myBids.filter((bid) => bid.status === "accepted");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <StatsCards
              stats={[
                {
                  label: "Available Listings",
                  value: listings.filter((l) => l.status === "active").length,
                  color: "green",
                },
                { label: "My Bids", value: myBids.length, color: "blue" },
                {
                  label: "Pending Bids",
                  value: pendingBids.length,
                  color: "amber",
                },
                {
                  label: "Accepted Bids",
                  value: acceptedBids.length,
                  color: "purple",
                },
              ]}
            />
            <div className="grid lg:grid-cols-2 gap-6">
              <Marketplace
                listings={listings
                  .filter((l) => l.status === "active")
                  .slice(0, 4)}
              />
              <div className="space-y-6">
                <MessagesPanel />
                <NotificationsPanel />
              </div>
            </div>
          </div>
        );

      case "marketplace":
        return (
          <Marketplace
            listings={listings.filter((l) => l.status === "active")}
          />
        );

      case "my-bids":
        return <BidsPanel bids={myBids} />;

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

export default DealerDashboard;
