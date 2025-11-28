"use client";

import React from "react";
import { useApp } from "@/contexts/AppContext";
import StatsCards from "./StatsCards";
import ListingsGrid from "./ListingsGrid";
import UsersPanel from "./UsersPanel";
import AnalyticsPanel from "./AnalyticsPanel";
import NotificationsPanel from "./NotificationsPanel";
import MessagesPanel from "./MessagesPanel";
import ProfileSettings from "./ProfileSettings";
import QualityAssurance from "./QualityAssurance";
import PaymentsPanel from "./PaymentsPanel";
import LogisticsPanel from "./LogisticsPanel";

interface AdminDashboardProps {
  currentPage: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentPage }) => {
  const { listings } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <StatsCards
              stats={[
                { label: "Total Users", value: 1247, color: "green" },
                {
                  label: "Active Listings",
                  value: listings.filter((l) => l.status === "active").length,
                  color: "blue",
                },
                { label: "Transactions", value: 89, color: "amber" },
                { label: "Revenue", value: "₹15.2L", color: "purple" },
              ]}
            />
            <div className="grid lg:grid-cols-2 gap-6">
              <ListingsGrid
                listings={listings.slice(0, 4)}
                title="Recent Listings"
              />
              <div className="space-y-6">
                <AnalyticsPanel />
                <NotificationsPanel />
              </div>
            </div>
          </div>
        );

      case "users":
        return <UsersPanel />;

      case "listings":
        return (
          <ListingsGrid listings={listings} title="All Listings" showActions />
        );

      case "quality-assurance":
        return <QualityAssurance />;

      case "payments":
        return <PaymentsPanel />;

      case "logistics":
        return <LogisticsPanel />;

      case "analytics":
        return <AnalyticsPanel fullView />;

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

export default AdminDashboard;
