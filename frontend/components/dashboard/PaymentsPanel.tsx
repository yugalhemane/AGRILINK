'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Download, Landmark, Eye, Plus, Info } from 'lucide-react';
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
      case 'completed': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'pending': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'failed': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'pending': return <Clock className="h-3.5 w-3.5" />;
      case 'failed': return <AlertCircle className="h-3.5 w-3.5" />;
      default: return <Clock className="h-3.5 w-3.5" />;
    }
  };

  const handleWithdraw = () => {
    toast.success('Withdrawal request submitted successfully to default bank account!');
  };

  const addBankAccount = () => {
    toast.success('Bank account linked successfully!');
    setShowAddAccount(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-outfit text-3xl font-extrabold text-white">Escrow Wallet & Financials</h2>
          <p className="text-sm text-on-surface-variant mt-1 font-inter">
            Monitor escrow balances, link clearance bank accounts, and download invoice statements.
          </p>
        </div>
        <button 
          onClick={() => toast.success('Generating financial statement statement.pdf...')}
          className="px-5 py-2.5 bg-surface-container-low border border-outline-variant/30 hover:border-[#68dba9]/30 text-white font-inter font-bold rounded-xl hover:bg-surface-container-high transition-all self-start sm:self-auto flex items-center gap-1.5 text-xs"
        >
          <Download className="h-4 w-4 text-[#68dba9]" />
          Download Statement
        </button>
      </div>

      {/* Balance Bento Rows */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-outline-variant/20 border-l-4 border-l-[#68dba9] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold font-inter text-on-surface-variant">Available Escrow Balance</span>
              <Landmark className="h-5 w-5 text-[#68dba9]" />
            </div>
            <div className="text-3xl font-outfit font-extrabold text-white">
              ₹{totalBalance.toLocaleString()}
            </div>
          </div>
          <button 
            className="w-full mt-5 py-2.5 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl text-xs shadow-lg shadow-[#68dba9]/10 transition-all font-inter" 
            onClick={handleWithdraw}
          >
            Withdraw Funds
          </button>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-outline-variant/20 border-l-4 border-l-amber-500 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold font-inter text-on-surface-variant">Pending Settlements</span>
              <Clock className="h-5 w-5 text-amber-500" />
            </div>
            <div className="text-3xl font-outfit font-extrabold text-white">
              ₹{pendingAmount.toLocaleString()}
            </div>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-2 font-inter leading-relaxed">
            Locked in active transport escrow. Expected release in 2-3 business days.
          </p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-outline-variant/20 border-l-4 border-l-[#c0c1ff] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold font-inter text-on-surface-variant">Monthly Earnings (Gross)</span>
              <TrendingUp className="h-5 w-5 text-[#c0c1ff]" />
            </div>
            <div className="text-3xl font-outfit font-extrabold text-white">
              ₹{monthlyEarnings.toLocaleString()}
            </div>
          </div>
          <p className="text-[10px] text-[#68dba9] mt-2 font-inter flex items-center gap-0.5 font-bold">
            <TrendingUp className="h-3.5 w-3.5" /> 15.2% growth from last month
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Transaction History Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-outfit font-bold text-lg text-white">Transaction Ledgers</h3>
            
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32 h-9 bg-surface-container-low/50 border-outline-variant/20 text-xs text-white rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 3 months</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div 
                key={transaction.id} 
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 glass-card rounded-2xl border border-outline-variant/15 hover:border-outline-variant/30 transition-all duration-300 gap-3"
              >
                <div className="flex items-start space-x-3.5">
                  <div className={`p-2 rounded-xl shrink-0 ${
                    transaction.type === 'credit' ? 'bg-[#68dba9]/10 text-[#68dba9]' : 'bg-red-500/10 text-red-400'
                  } border border-outline-variant/10`}>
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 font-inter text-xs">
                    <p className="font-bold text-white leading-snug">{transaction.description}</p>
                    <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">TX: {transaction.transactionId}</p>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">{new Date(transaction.date).toLocaleDateString()} • Method: {transaction.paymentMethod}</p>
                  </div>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 border-t sm:border-t-0 border-outline-variant/10 pt-2.5 sm:pt-0 shrink-0">
                  <p className={`font-outfit font-extrabold text-sm ${
                    transaction.type === 'credit' ? 'text-[#7dffa2]' : 'text-red-400'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'} ₹{transaction.amount.toLocaleString()}
                  </p>
                  <Badge className={`px-2 py-0.5 rounded-md text-[9px] uppercase font-bold flex items-center gap-1 ${getStatusColor(transaction.status)}`}>
                    {getStatusIcon(transaction.status)}
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bank Accounts Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-outfit font-bold text-lg text-white">Linked Bank Accounts</h3>
            <button 
              onClick={() => setShowAddAccount(true)}
              className="px-3.5 py-1.5 bg-[#68dba9]/10 border border-[#68dba9]/30 hover:bg-[#68dba9]/20 text-[#68dba9] rounded-xl text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus className="h-3.5 w-3.5" /> Add Bank
            </button>
          </div>

          <div className="space-y-4">
            {bankAccounts.map((account) => (
              <div key={account.id} className="glass-card p-5 rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#c0c1ff]/10 rounded-xl flex items-center justify-center shrink-0 border border-outline-variant/10">
                        <CreditCard className="h-5 w-5 text-[#c0c1ff]" />
                      </div>
                      <div>
                        <h4 className="font-outfit font-bold text-white text-sm leading-tight">{account.bankName}</h4>
                        <p className="text-xs text-on-surface-variant font-mono mt-0.5">{account.accountNumber}</p>
                      </div>
                    </div>
                    {account.isDefault && (
                      <span className="px-2 py-0.5 rounded bg-[#68dba9]/10 text-[#68dba9] text-[8px] font-bold uppercase tracking-wider border border-[#68dba9]/20">
                        Default
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-xs text-on-surface-variant font-inter border-t border-outline-variant/10 pt-3">
                    <p>IFSC Code: <strong className="text-white font-mono">{account.ifscCode}</strong></p>
                    <p>Account Holder: <strong className="text-white">{account.accountHolderName}</strong></p>
                  </div>
                </div>

                <div className="flex gap-2.5 mt-4">
                  {!account.isDefault && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex-1 border-outline-variant/20 hover:border-outline-variant/40 hover:bg-surface-container-high text-white text-xs font-bold h-9 rounded-xl"
                      onClick={() => toast.success('Set bank account as default successfully')}
                    >
                      Set Default
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-red-500/20 hover:border-red-500/40 bg-red-500/5 hover:bg-red-500/10 text-red-400 text-xs font-bold h-9 rounded-xl px-4"
                    onClick={() => toast.error('Linked account removed.')}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Secure Platform Tip */}
          <div className="glass-card p-4 rounded-2xl border border-outline-variant/15 flex items-start gap-3 bg-surface-container-low/20">
            <Info className="h-5 w-5 text-[#68dba9] shrink-0 mt-0.5" />
            <div className="text-xs text-on-surface-variant leading-relaxed font-inter">
              <h5 className="font-bold text-white mb-0.5">Clearing Operations Information</h5>
              <ul className="list-disc pl-3.5 space-y-1 mt-1 text-[11px]">
                <li>Withdrawal settlements are cleared within 24 bank hours.</li>
                <li>Platform commissions are locked to 2.0% raw flat rate.</li>
                <li>Transfers leverage encrypted standard RBI clearing gateways.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Add Bank Account Modal */}
      {showAddAccount && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="glass-card w-full max-w-md border border-outline-variant/20 rounded-3xl shadow-2xl p-6 space-y-5">
            <h3 className="font-outfit font-bold text-xl text-white pb-3 border-b border-outline-variant/10">
              Link Bank Account
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Associated Bank Name</Label>
                <Input 
                  placeholder="e.g. State Bank of India" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Account Number</Label>
                <Input 
                  placeholder="Enter complete bank account number" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Bank IFSC Code</Label>
                <Input 
                  placeholder="e.g. SBIN0001234" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter font-mono uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Account Holder Legal Name</Label>
                <Input 
                  placeholder="Enter name matching passbook documentation" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setShowAddAccount(false)}
                className="flex-1 border-outline-variant/20 hover:border-outline-variant/40 hover:bg-surface-container-high text-white rounded-xl font-bold h-11"
              >
                Cancel
              </Button>
              <Button 
                onClick={addBankAccount}
                className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-11 shadow-lg shadow-[#68dba9]/10"
              >
                Link Account
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsPanel;