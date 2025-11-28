'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Stat {
  label: string;
  value: string | number;
  change?: number;
  color: 'green' | 'blue' | 'amber' | 'purple';
}

interface StatsCardsProps {
  stats: Stat[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return 'border-green-200 bg-green-50 text-green-700';
      case 'blue':
        return 'border-blue-200 bg-blue-50 text-blue-700';
      case 'amber':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      case 'purple':
        return 'border-purple-200 bg-purple-50 text-purple-700';
      default:
        return 'border-gray-200 bg-gray-50 text-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className={`border-2 ${getColorClasses(stat.color)}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{stat.value}</div>
            {stat.change !== undefined && (
              <div className="flex items-center text-xs">
                {stat.change >= 0 ? (
                  <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                )}
                <span className={stat.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {Math.abs(stat.change)}% from last month
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;