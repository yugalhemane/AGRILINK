"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface Listing {
  id: string;
  farmerId: string;
  farmerName: string;
  cropType: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  grade: string;
  harvestDate: string;
  location: string;
  description: string;
  images: string[];
  status: "active" | "sold" | "reserved";
  createdAt: string;
  contactPhone?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  listingId?: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Bid {
  id: string;
  listingId: string;
  dealerId: string;
  dealerName: string;
  amount: number;
  quantity: number;
  message?: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

interface AppContextType {
  listings: Listing[];
  messages: Message[];
  bids: Bid[];
  listingsLoading: boolean;
  messagesLoading: boolean;
  bidsLoading: boolean;
  loadListings: (force?: boolean) => Promise<void>;
  loadMessages: (force?: boolean) => Promise<void>;
  loadBids: (force?: boolean) => Promise<void>;
  addListing: (listing: Omit<Listing, "id" | "createdAt">) => Promise<Listing>;
  updateListing: (id: string, updates: Partial<Listing>) => void;
  deleteListing: (id: string) => void;
  sendMessage: (message: Omit<Message, "id" | "senderId" | "timestamp" | "read">) => void;
  placeBid: (bid: Omit<Bid, "id" | "createdAt">) => void;
  updateBidStatus: (bidId: string, status: Bid["status"]) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [listingsLoading, setListingsLoading] = useState<boolean>(false);
  const [messagesLoading, setMessagesLoading] = useState<boolean>(false);
  const [bidsLoading, setBidsLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const authToken = useMemo(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("agrilink-token") || "";
  }, []);

  const loadListings = async (force = false) => {
    if (listings.length > 0 && !force) return;
    setListingsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/listings`);
      if (res.ok) {
        const data = await res.json();
        const normalized = (data.listings || []).map((l: any) => ({
          ...l,
          id: l._id || l.id,
          farmerId: l.farmerId?._id?.toString() || l.farmerId?.toString() || l.farmerId,
        }));
        setListings(normalized);
      }
    } catch (e) {
      console.error("Failed to load listings:", e);
    } finally {
      setListingsLoading(false);
    }
  };

  const loadMessages = async (force = false) => {
    if (!authToken) return;
    if (messages.length > 0 && !force) return;
    setMessagesLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/messages`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        const normalized = (data.messages || []).map((msg: any) => ({
          ...msg,
          id: msg._id || msg.id,
          senderId: msg.senderId?._id?.toString() || msg.senderId?.toString() || msg.senderId,
          receiverId: msg.receiverId?._id?.toString() || msg.receiverId?.toString() || msg.receiverId,
          listingId: msg.listingId?._id?.toString() || msg.listingId?.toString() || msg.listingId,
          timestamp: msg.createdAt || msg.timestamp,
          senderName: msg.senderId?.name || msg.senderName,
          receiverName: msg.receiverId?.name || msg.receiverName,
        }));
        setMessages(normalized);
      }
    } catch (e) {
      console.error("Failed to load messages:", e);
    } finally {
      setMessagesLoading(false);
    }
  };

  const loadBids = async (force = false) => {
    if (!authToken) return;
    if (bids.length > 0 && !force) return;
    setBidsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/bids`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        const normalized = (data.bids || []).map((bid: any) => ({
          ...bid,
          id: bid._id || bid.id,
          listingId: bid.listingId?._id?.toString() || bid.listingId?.toString() || bid.listingId,
          dealerId: bid.dealerId?._id?.toString() || bid.dealerId?.toString() || bid.dealerId,
          createdAt: bid.createdAt || new Date().toISOString(),
        }));
        setBids(normalized);
      }
    } catch (e) {
      console.error("Failed to load bids:", e);
    } finally {
      setBidsLoading(false);
    }
  };

  useEffect(() => {
    if (!authToken) {
      setListings([]);
      setMessages([]);
      setBids([]);
    }
  }, [authToken]);

  const addListing = async (listing: Omit<Listing, "id" | "createdAt">): Promise<Listing> => {
    const res = await fetch(`${API_BASE}/api/listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: JSON.stringify(listing),
    });
    if (!res.ok) throw new Error("Failed to create listing");
    const data = await res.json();
    if (!data.listing) throw new Error("Listing not created");
    
    const normalizedListing = {
      ...data.listing,
      id: data.listing._id || data.listing.id,
      farmerId:
        data.listing.farmerId?._id ||
        data.listing.farmerId ||
        data.listing.farmerId,
    };
    setListings((prev) => [normalizedListing as Listing, ...prev]);
    return normalizedListing as Listing;
  };

  const updateListing = async (id: string, updates: Partial<Listing>) => {
    try {
      const res = await fetch(`${API_BASE}/api/listings/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update listing");
      const data = await res.json();
      if (data.listing) {
        const normalizedListing = {
          ...data.listing,
          id: data.listing._id || data.listing.id,
          farmerId:
            data.listing.farmerId?._id ||
            data.listing.farmerId ||
            data.listing.farmerId,
        };
        setListings((prev) =>
          prev.map((l) =>
            l.id === id || l.id === normalizedListing.id
              ? (normalizedListing as Listing)
              : l
          )
        );
      }
    } catch (e) {
      // noop
    }
  };

  const deleteListing = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/listings/${id}`, {
        method: "DELETE",
        headers: {
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
      });
      if (!res.ok) throw new Error("Failed to delete listing");
      setListings((prev) => prev.filter((listing) => listing.id !== id));
    } catch (e) {
      // noop
    }
  };

  const sendMessage = async (
    message: Omit<Message, "id" | "senderId" | "timestamp" | "read">
  ) => {
    try {
      const res = await fetch(`${API_BASE}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify(message),
      });
      if (!res.ok) throw new Error("Failed to send message");
      const data = await res.json();
      if (data.message) {
        const normalizedMessage = {
          ...data.message,
          id: data.message._id || data.message.id,
          senderId:
            data.message.senderId?._id ||
            data.message.senderId ||
            data.message.senderId,
          receiverId:
            data.message.receiverId?._id ||
            data.message.receiverId ||
            data.message.receiverId,
          listingId:
            data.message.listingId?._id ||
            data.message.listingId ||
            data.message.listingId,
          timestamp: data.message.createdAt || data.message.timestamp,
        };
        setMessages((prev) => [...prev, normalizedMessage as Message]);
      }
    } catch (e) {
      console.error("Failed to send message:", e);
      throw e;
    }
  };

  const placeBid = async (bid: Omit<Bid, "id" | "createdAt">) => {
    try {
      const res = await fetch(
        `${API_BASE}/api/listings/${bid.listingId}/bids`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          },
          body: JSON.stringify({
            amount: bid.amount,
            quantity: bid.quantity,
            message: bid.message,
          }),
        }
      );
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to place bid");
      }
      const data = await res.json();
      if (data.bid) {
        const normalizedBid = {
          ...data.bid,
          id: data.bid._id || data.bid.id,
          listingId:
            data.bid.listingId?._id?.toString() ||
            data.bid.listingId?.toString() ||
            data.bid.listingId,
          dealerId:
            data.bid.dealerId?._id?.toString() ||
            data.bid.dealerId?.toString() ||
            data.bid.dealerId,
          createdAt: data.bid.createdAt || new Date().toISOString(),
        };
        setBids((prev) => [...prev, normalizedBid as Bid]);
        return normalizedBid;
      }
    } catch (e) {
      console.error("Failed to place bid:", e);
      throw e;
    }
  };

  const updateBidStatus = async (bidId: string, status: Bid["status"]) => {
    try {
      const res = await fetch(`${API_BASE}/api/bids/${bidId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update bid status");
      const data = await res.json();
      if (data.bid) {
        const normalizedBid = {
          ...data.bid,
          id: data.bid._id || data.bid.id,
          listingId:
            data.bid.listingId?._id?.toString() ||
            data.bid.listingId?.toString() ||
            data.bid.listingId,
          dealerId:
            data.bid.dealerId?._id?.toString() ||
            data.bid.dealerId?.toString() ||
            data.bid.dealerId,
        };
        setBids((prev) =>
          prev.map((bid) => (bid.id === bidId ? (normalizedBid as Bid) : bid))
        );
      }
    } catch (e) {
      console.error("Failed to update bid status:", e);
      throw e;
    }
  };

  return (
    <AppContext.Provider
      value={{
        listings,
        messages,
        bids,
        listingsLoading,
        messagesLoading,
        bidsLoading,
        loadListings,
        loadMessages,
        loadBids,
        addListing,
        updateListing,
        deleteListing,
        sendMessage,
        placeBid,
        updateBidStatus,
        isLoading: isLoading || listingsLoading || messagesLoading || bidsLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
