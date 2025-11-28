'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

// Mock users data
const mockUsers = [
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
  const handleVerifyUser = (userId: string) => {
    toast.success('User verified successfully');
  };

  const handleBlockUser = (userId: string) => {
    toast.error('User blocked');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'farmer': return 'bg-blue-100 text-blue-800';
      case 'dealer': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Users className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{mockUsers.length}</p>
              <p className="text-sm text-gray-600">Total Users</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{mockUsers.filter(u => u.verified).length}</p>
              <p className="text-sm text-gray-600">Verified</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <AlertCircle className="h-8 w-8 text-amber-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{mockUsers.filter(u => !u.verified).length}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Shield className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{mockUsers.filter(u => u.role === 'farmer').length}</p>
              <p className="text-sm text-gray-600">Farmers</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockUsers.map((user) => (
              <Card key={user.id} className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{user.name}</h3>
                          {user.verified && <CheckCircle className="h-4 w-4 text-green-600" />}
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{user.phone}</p>
                        <p className="text-sm text-gray-600">{user.location}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-2">
                        Joined: {new Date(user.joinDate).toLocaleDateString()}
                      </div>
                      
                      {user.role === 'farmer' && (
                        <div className="text-sm text-gray-600 mb-2">
                          {user.listingsCount} listings
                        </div>
                      )}
                      
                      {user.role === 'dealer' && (
                        <div className="text-sm text-gray-600 mb-2">
                          Business ID: {user.businessId}
                        </div>
                      )}

                      <div className="flex space-x-2">
                        {!user.verified && (
                          <Button
                            size="sm"
                            onClick={() => handleVerifyUser(user.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Verify
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBlockUser(user.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Block
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UsersPanel;