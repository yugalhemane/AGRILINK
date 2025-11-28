'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, DollarSign, Users, Package } from 'lucide-react';

interface AnalyticsPanelProps {
  fullView?: boolean;
}

// Mock analytics data
const monthlyGrowth = [
  { month: 'Jan', users: 120, transactions: 45, revenue: 125000 },
  { month: 'Feb', users: 180, transactions: 78, revenue: 189000 },
  { month: 'Mar', users: 240, transactions: 112, revenue: 267000 },
  { month: 'Apr', users: 320, transactions: 156, revenue: 398000 },
  { month: 'May', users: 450, transactions: 203, revenue: 512000 },
  { month: 'Jun', users: 580, transactions: 267, revenue: 678000 }
];

const cropDistribution = [
  { name: 'Wheat', value: 35, color: '#3B82F6' },
  { name: 'Rice', value: 25, color: '#10B981' },
  { name: 'Cotton', value: 15, color: '#F59E0B' },
  { name: 'Corn', value: 12, color: '#EF4444' },
  { name: 'Others', value: 13, color: '#8B5CF6' }
];

const regionData = [
  { region: 'Punjab', listings: 45, transactions: 32 },
  { region: 'Haryana', listings: 38, transactions: 28 },
  { region: 'UP', listings: 42, transactions: 25 },
  { region: 'Gujarat', listings: 35, transactions: 22 },
  { region: 'Maharashtra', listings: 29, transactions: 18 }
];

const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ fullView = false }) => {
  if (!fullView) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Platform Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <DollarSign className="mx-auto h-6 w-6 text-blue-600 mb-1" />
                <p className="text-lg font-bold">₹15.2L</p>
                <p className="text-xs text-gray-600">Monthly Revenue</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Users className="mx-auto h-6 w-6 text-green-600 mb-1" />
                <p className="text-lg font-bold">580</p>
                <p className="text-xs text-gray-600">Active Users</p>
              </div>
            </div>

            {/* Mini Chart */}
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyGrowth.slice(-4)}>
                  <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} dot={false} />
                  <XAxis dataKey="month" hide />
                  <YAxis hide />
                  <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Revenue']} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-blue-600">₹15.2L</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-xs text-green-600 mt-1">↑ 12.5% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-green-600">580</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
            <p className="text-xs text-green-600 mt-1">↑ 8.3% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Transactions</p>
                <p className="text-2xl font-bold text-amber-600">267</p>
              </div>
              <Package className="h-8 w-8 text-amber-500" />
            </div>
            <p className="text-xs text-green-600 mt-1">↑ 15.2% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-2xl font-bold text-purple-600">₹2,540</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
            <p className="text-xs text-red-600 mt-1">↓ 2.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Growth Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#3B82F6" name="Users" strokeWidth={2} />
                  <Line type="monotone" dataKey="transactions" stroke="#10B981" name="Transactions" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Crop Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Crop Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cropDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {cropDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="listings" fill="#3B82F6" name="Listings" />
                <Bar dataKey="transactions" fill="#10B981" name="Transactions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsPanel;