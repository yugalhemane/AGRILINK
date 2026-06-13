'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X } from 'lucide-react';

interface SearchFiltersProps {
  onSearch: (filters: SearchFilters) => void;
  onReset: () => void;
}

export interface SearchFilters {
  search?: string;
  cropType?: string;
  location?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
}

const SearchFiltersComponent: React.FC<SearchFiltersProps> = ({ onSearch, onReset }) => {
  const [filters, setFilters] = useState<SearchFilters>({});

  const handleChange = (key: keyof SearchFilters, value: string | number | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value || undefined }));
  };

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleReset = () => {
    setFilters({});
    onReset();
  };

  const hasFilters = Object.values(filters).some(v => v !== undefined && v !== '');

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search crops, varieties..."
              value={filters.search || ''}
              onChange={(e) => handleChange('search', e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filters.cropType || 'all'} onValueChange={(v) => handleChange('cropType', v === 'all' ? undefined : v)}>
            <SelectTrigger>
              <SelectValue placeholder="Crop Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Crops</SelectItem>
              <SelectItem value="Wheat">Wheat</SelectItem>
              <SelectItem value="Rice">Rice</SelectItem>
              <SelectItem value="Corn">Corn</SelectItem>
              <SelectItem value="Soybean">Soybean</SelectItem>
              <SelectItem value="Cotton">Cotton</SelectItem>
            </SelectContent>
          </Select>

          <Input
            placeholder="Location"
            value={filters.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
          />

          <Select value={filters.status || 'all'} onValueChange={(v) => handleChange('status', v === 'all' ? undefined : v)}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="number"
            placeholder="Min Price"
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
          />

          <Input
            type="number"
            placeholder="Max Price"
            value={filters.maxPrice || ''}
            onChange={(e) => handleChange('maxPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
          />

          <div className="flex gap-2">
            <Button onClick={handleSearch} className="flex-1">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            {hasFilters && (
              <Button variant="outline" onClick={handleReset}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchFiltersComponent;

