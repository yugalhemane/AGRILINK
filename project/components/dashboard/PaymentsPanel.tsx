'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  transactionId: string;
  paymentMethod: string;
}

interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountHolderName: string;
  isDefault: boolean;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'credit',
    amount: 105000,
    description: 'Payment for Wheat - 50 quintals',
    status: 'completed',
    date: '2024-01-20',
    transactionId: 'TXN123456789',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: '2',
    type: 'debit',
    amount: 2100,
    description: 'Platform commission (2%)',
    status: 'completed',
    date: '2024-01-20',
    transactionId: 'TXN123456790',
    paymentMethod: 'Auto Debit'
  },
  {
    id: '3',
    type: 'credit',
    amount: 67500,
    description: 'Payment for Rice - 25 quintals',
    status: 'pending',
    date: '2024-01-22',
    transactionId: 'TXN123456791',
    paymentMethod: 'Escrow Release'
  },
  {
    id: '4',
    type: 'debit',
    amount: 500,
    description: 'Quality check fee',
    status: 'completed',
    date: '2024-01-18',
    transactionId: 'TXN123456792',
    paymentMethod: 'Wallet'
  }
];

const mockBankAccounts: BankAccount[] = [
  {
    id: '1',
    bankName: 'State Bank of India',
    accountNumber: '****1234',
    ifscCode: 'SBIN0001234',
    accountHolderName: 'Rajesh Kumar',
    isDefault: true
  },
  {
    id: '2',
    bankName: 'HDFC Bank',
    accountNumber: '****5678',
    ifscCode: 'HDFC0001234',
    accountHolderName: 'Rajesh Kumar',
    isDefault: false
  }
];

const PaymentsPanel = () => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [bankAccounts, setBankAccounts] = useState(mockBankAccounts);
  const [showAddAccount, setShowAddAccount] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('30');

  const totalBalance = 245000;
  const pendingAmount = transactions
    .filter(t => t.status === 'pending' && t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const monthlyEarnings = transactions
    .filter(t => t.type === 'credit' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'failed': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleWithdraw = () => {
    toast.success('Withdrawal request submitted successfully!');
  };

  const addBankAccount = () => {
    toast.success('Bank account added successfully!');
    setShowAddAccount(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Payments & Wallet</h2>
          <p className="text-gray-600">Manage your earnings and payment methods</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Download className="mr-2 h-4 w-4" />
          Download Statement
        </Button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available Balance</p>
                <p className="text-2xl font-bold text-green-600">₹{totalBalance.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
            <Button className="w-full mt-4 bg-green-600 hover:bg-green-700" onClick={handleWithdraw}>
              Withdraw Funds
            </Button>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Amount</p>
                <p className="text-2xl font-bold text-amber-600">₹{pendingAmount.toLocaleString()}</p>
              </div>
              <Clock className="h-8 w-8 text-amber-500" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Expected in 2-3 business days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Earnings</p>
                <p className="text-2xl font-bold text-blue-600">₹{monthlyEarnings.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-xs text-green-600 mt-2">↑ 15.2% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Transaction History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Transaction History</CardTitle>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 3 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <DollarSign className={`h-4 w-4 ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.description}</p>
                      <p className="text-xs text-gray-500">{transaction.transactionId}</p>
                      <p className="text-xs text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                    </p>
                    <Badge className={getStatusColor(transaction.status)}>
                      {getStatusIcon(transaction.status)}
                      <span className="ml-1">{transaction.status}</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bank Accounts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Bank Accounts</CardTitle>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowAddAccount(true)}
              >
                Add Account
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bankAccounts.map((account) => (
                <Card key={account.id} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="h-8 w-8 text-blue-600" />
                        <div>
                          <p className="font-semibold">{account.bankName}</p>
                          <p className="text-sm text-gray-600">{account.accountNumber}</p>
                        </div>
                      </div>
                      {account.isDefault && (
                        <Badge className="bg-green-100 text-green-800">Default</Badge>
                      )}
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>IFSC: {account.ifscCode}</p>
                      <p>Account Holder: {account.accountHolderName}</p>
                    </div>

                    <div className="flex space-x-2 mt-3">
                      {!account.isDefault && (
                        <Button variant="outline" size="sm">
                          Set as Default
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="text-red-600">
                        Remove
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Payment Methods Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Payment Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Payments are processed within 2-3 business days</li>
                <li>• Platform commission: 2% per transaction</li>
                <li>• Minimum withdrawal amount: ₹1,000</li>
                <li>• All transactions are secured with 256-bit encryption</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Bank Account Modal */}
      {showAddAccount && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Add Bank Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Bank Name</Label>
                <Input placeholder="Enter bank name" />
              </div>

              <div className="space-y-2">
                <Label>Account Number</Label>
                <Input placeholder="Enter account number" />
              </div>

              <div className="space-y-2">
                <Label>IFSC Code</Label>
                <Input placeholder="Enter IFSC code" />
              </div>

              <div className="space-y-2">
                <Label>Account Holder Name</Label>
                <Input placeholder="Enter account holder name" />
              </div>

              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAddAccount(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={addBankAccount}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Add Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default PaymentsPanel;