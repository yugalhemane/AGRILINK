'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Shield, AlertCircle, CheckCircle, Trash2, ShieldCheck, Star } from 'lucide-react';
import { toast } from 'sonner';

// Mock users data
const initialUsers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    phone: '+91-9876543210',
    role: 'farmer',
    location: 'Punjab, India',
    verified: true,
    joinDate: '2024-01-15',
    listingsCount: 8,
    status: 'active'
  },
  {
    id: '2',
    name: 'Agri Traders Ltd',
    phone: '+91-9876543211',
    role: 'dealer',
    location: 'Delhi, India',
    verified: true,
    joinDate: '2024-01-10',
    businessId: 'AT123456',
    transactionsCount: 15,
    status: 'active'
  },
  {
    id: '3',
    name: 'Suresh Patel',
    phone: '+91-9876543213',
    role: 'farmer',
    location: 'Gujarat, India',
    verified: false,
    joinDate: '2024-01-20',
    listingsCount: 2,
    status: 'pending'
  },
  {
    id: '4',
    name: 'Farm Fresh Ltd',
    phone: '+91-9876543214',
    role: 'dealer',
    location: 'Maharashtra, India',
    verified: false,
    joinDate: '2024-01-22',
    businessId: 'FF789012',
    transactionsCount: 0,
    status: 'pending'
  }
];

const UsersPanel = () => {
  const [users, setUsers] = useState(initialUsers);

  const handleVerifyUser = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, verified: true, status: 'active' } : u));
    toast.success('User credentials and certifications successfully verified!');
  };

  const handleBlockUser = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'blocked' } : u));
    toast.error('User restricted from submitting marketplace records.');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'pending': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'blocked': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'farmer': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'dealer': return 'bg-[#c0c1ff]/10 text-[#c0c1ff] border border-[#c0c1ff]/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header */}
      <div>
        <h2 className="font-outfit text-3xl font-extrabold text-white">System User Audits</h2>
        <p className="text-sm text-on-surface-variant mt-1 font-inter">
          Audit and authorize trading permissions for agricultural producers and commercial dealers.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Registered Accounts</div>
          <div className="text-3xl font-outfit font-extrabold text-white">{users.length}</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <Users className="w-3.5 h-3.5" /> Live accounts database
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Verified Partners</div>
          <div className="text-3xl font-outfit font-extrabold text-white">{users.filter(u => u.verified).length}</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <CheckCircle className="w-3.5 h-3.5" /> Audit clearance 100%
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Awaiting Clearance</div>
          <div className="text-3xl font-outfit font-extrabold text-white">{users.filter(u => !u.verified).length}</div>
          <div className="text-[10px] text-amber-400 mt-1.5 flex items-center gap-0.5">
            <AlertCircle className="w-3.5 h-3.5" /> High priority queue
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Farming Partners</div>
          <div className="text-3xl font-outfit font-extrabold text-white">{users.filter(u => u.role === 'farmer').length}</div>
          <div className="text-[10px] text-on-surface-variant mt-1.5">Direct crop producers</div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-outfit font-bold text-lg text-white mb-2 flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#68dba9]" />
          Operations Queue
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {users.map((user) => (
            <div 
              key={user.id} 
              className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5 flex flex-col justify-between hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <Avatar className="h-12 w-12 shrink-0 border border-outline-variant/20 bg-surface-container-high text-white">
                  <AvatarFallback className="bg-surface-container-high text-white font-outfit font-bold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="min-w-0 flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-outfit font-bold text-base text-white truncate leading-tight">{user.name}</h4>
                    {user.verified && <ShieldCheck className="h-4 w-4 text-[#68dba9] shrink-0" />}
                  </div>
                  <p className="text-xs text-on-surface-variant font-mono mt-0.5">{user.phone}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5 font-inter">{user.location}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${getRoleColor(user.role)}`}>
                      {user.role}
                    </Badge>
                    <Badge className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${getStatusColor(user.status)}`}>
                      {user.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-outline-variant/10 pt-4 mt-5 text-xs font-inter text-on-surface-variant">
                <div className="space-y-1">
                  <div>Joined System: <strong className="text-white">{new Date(user.joinDate).toLocaleDateString()}</strong></div>
                  {user.role === 'farmer' ? (
                    <div>Active Inventory: <strong className="text-[#68dba9]">{user.listingsCount} lots listed</strong></div>
                  ) : (
                    <div>Business License: <strong className="text-[#c0c1ff] font-mono">{user.businessId}</strong></div>
                  )}
                </div>
                
                <div className="flex gap-2 shrink-0">
                  {!user.verified && user.status !== 'blocked' && (
                    <Button
                      size="sm"
                      onClick={() => handleVerifyUser(user.id)}
                      className="bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl text-xs h-9 px-4 shadow-lg shadow-[#68dba9]/10"
                    >
                      Authorize License
                    </Button>
                  )}
                  {user.status !== 'blocked' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleBlockUser(user.id)}
                      className="border-red-500/20 hover:border-red-500/40 bg-red-500/5 hover:bg-red-500/10 text-red-400 font-bold rounded-xl text-xs h-9 px-4"
                    >
                      Restrict Account
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsersPanel;