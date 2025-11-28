'use client';

import React, { useState, useEffect, useCallback } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import ListingsGrid from './ListingsGrid';
import { Card, CardContent } from '@/components/ui/card';
import { Listing } from '@/contexts/AppContext';

interface InfiniteListingsProps {
  initialListings: Listing[];
  fetchMore: (page: number, filters?: any) => Promise<{ listings: Listing[]; hasMore: boolean }>;
  filters?: any;
}

const InfiniteListings: React.FC<InfiniteListingsProps> = ({ initialListings, fetchMore, filters }) => {
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setListings(initialListings);
    setPage(1);
    setHasMore(initialListings.length > 0);
  }, [initialListings]);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const nextPage = page + 1;
      const result = await fetchMore(nextPage, filters);
      
      if (result.listings.length > 0) {
        setListings(prev => [...prev, ...result.listings]);
        setPage(nextPage);
        setHasMore(result.hasMore);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Failed to load more listings:', error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading, fetchMore, filters]);

  return (
    <div>
      <InfiniteScroll
        dataLength={listings.length}
        next={loadMore}
        hasMore={hasMore}
        loader={
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading more listings...</p>
          </div>
        }
        endMessage={
          <Card className="mt-4">
            <CardContent className="py-8 text-center text-gray-500">
              <p>No more listings to load</p>
            </CardContent>
          </Card>
        }
      >
        <ListingsGrid listings={listings} title="" />
      </InfiniteScroll>
    </div>
  );
};

export default InfiniteListings;

