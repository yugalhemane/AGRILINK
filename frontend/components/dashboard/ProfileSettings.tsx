'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  User, 
  MapPin, 
  Phone, 
  Shield, 
  CreditCard,
  Mail,
  Edit,
  Save,
  X,
  Bell,
  Lock,
  Trash2,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';

const ProfileSettings = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    businessId: (user as any)?.businessId || '',
    description: ''
  });

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Profile Header Card */}
      <div className="glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Ambient background glow inside the header */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#68dba9]/5 blur-[80px] rounded-full pointer-events-none"></div>
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 relative z-10">
          <Avatar className="h-24 w-24 shrink-0 border-2 border-[#68dba9]/20 rounded-2xl bg-[#181b25] shadow-lg">
            <AvatarFallback className="text-2xl font-bold font-outfit text-[#68dba9]">
              {user?.name?.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-3 mb-3 gap-2">
              <h2 className="text-2xl font-outfit font-bold text-white">{user?.name}</h2>
              {user?.verified && (
                <Badge className="bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 font-inter font-medium rounded-full py-0.5 px-2.5 shrink-0 flex items-center gap-1 text-[10px] uppercase tracking-wider">
                  <Shield className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            
            <div className="space-y-2 text-on-surface-variant font-inter text-xs flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-on-surface-variant/70" />
                <span>{user?.email}</span>
              </div>
              {user?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-on-surface-variant/70" />
                  <span>{user?.phone}</span>
                </div>
              )}
              {user?.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-on-surface-variant/70" />
                  <span>{user.location}</span>
                </div>
              )}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-semibold tracking-wider bg-surface-container-high px-2 py-0.5 rounded-md text-white border border-outline-variant/20 capitalize">
                  {user?.role} Command Center
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-outfit font-semibold text-xs flex items-center justify-center gap-2 transition-all duration-300 ${
              isEditing 
                ? 'bg-surface-container border border-outline-variant/30 text-white hover:bg-surface-container-high'
                : 'bg-[#68dba9] text-[#003825] hover:opacity-90 shadow-md shadow-[#68dba9]/10'
            }`}
          >
            {isEditing ? (
              <>
                <X className="h-3.5 w-3.5" /> Cancel Edit
              </>
            ) : (
              <>
                <Edit className="h-3.5 w-3.5" /> Edit Profile
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid: Editor & Settings */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Personal Information Editor */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 md:p-8 space-y-6">
          <div className="border-b border-outline-variant/20 pb-4">
            <h3 className="font-outfit text-lg font-bold text-white">Personal Information</h3>
            <p className="text-xs text-on-surface-variant">Update your farm operator profile metadata.</p>
          </div>

          <div className="space-y-4 font-inter text-xs">
            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={!isEditing}
                className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-on-surface-variant/40"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">Phone Number</label>
              <input
                type="text"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={!isEditing}
                className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-on-surface-variant/40"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">Location Zone</label>
              <input
                type="text"
                placeholder="City, State, Country"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                disabled={!isEditing}
                className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-on-surface-variant/40"
              />
            </div>

            {user?.role === 'dealer' && (
              <div className="space-y-1.5">
                <label className="text-on-surface-variant font-semibold block px-0.5">Business Registration ID</label>
                <input
                  type="text"
                  value={formData.businessId}
                  onChange={(e) => handleInputChange('businessId', e.target.value)}
                  disabled={!isEditing}
                  className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-on-surface-variant/40"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">About / Operational Bio</label>
              <textarea
                rows={4}
                placeholder="Describe your fields, produce types, or sourcing requirements..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                disabled={!isEditing}
                className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl px-4 py-3 outline-none transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-on-surface-variant/40 resize-none"
              />
            </div>

            {isEditing && (
              <div className="flex gap-3 pt-3 animate-fadeIn">
                <button
                  onClick={handleSave}
                  className="flex-1 h-12 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] hover:opacity-90 font-outfit font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Save className="h-4 w-4" /> Save Operations Profile
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Side Cards: Account Status & Security */}
        <div className="lg:col-span-5 space-y-6">
          {/* Account Status Card */}
          <div className="glass-card rounded-3xl p-6 md:p-8 space-y-4">
            <h3 className="font-outfit text-base font-bold text-white mb-2">Operational Verification</h3>
            
            <div className="space-y-3 font-inter text-xs">
              {/* Verification Info */}
              <div className="flex items-center justify-between p-4 bg-[#68dba9]/5 border border-[#68dba9]/10 rounded-2xl">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-[#68dba9]" />
                  <div>
                    <span className="font-bold text-white block">Identity Check</span>
                    <span className="text-[10px] text-on-surface-variant">Regulatory mandi review status</span>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                  user?.verified 
                    ? 'bg-[#68dba9]/20 text-[#68dba9]' 
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {user?.verified ? 'Verified' : 'Pending'}
                </span>
              </div>

              {/* Profile Completion Info */}
              <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-[#7dffa2]" />
                  <div>
                    <span className="font-bold text-white block">Wizard Status</span>
                    <span className="text-[10px] text-on-surface-variant">Profile telemetry setup</span>
                  </div>
                </div>
                <span className="text-[#7dffa2] font-outfit font-bold text-sm bg-[#7dffa2]/10 px-2.5 py-0.5 rounded-lg border border-[#7dffa2]/20">
                  {user?.profileComplete ? '100%' : '80%'}
                </span>
              </div>

              {/* Payment Info / Bank Settings */}
              {user?.role === 'farmer' && (
                <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-on-surface-variant" />
                    <div>
                      <span className="font-bold text-white block">Banking & Escrow</span>
                      <span className="text-[10px] text-on-surface-variant">Link account for payouts</span>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => toast.info("Payment gateway setup initiated...")}
                    className="text-xs bg-[#68dba9] text-[#003825] hover:opacity-90 font-outfit font-bold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Setup
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Security & System Settings Card */}
          <div className="glass-card rounded-3xl p-6 md:p-8 space-y-4">
            <h3 className="font-outfit text-base font-bold text-white mb-2">Security & Alerts</h3>
            
            <div className="space-y-2 font-inter text-xs">
              <button 
                onClick={() => toast.info("Device alerts and settings opened.")}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-outline-variant/10 bg-surface-container-low/50 hover:bg-surface-container-low hover:border-outline-variant/30 text-white transition-all text-left"
              >
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-on-surface-variant" />
                  <span>Configure Notifications</span>
                </div>
                <span className="text-[10px] text-on-surface-variant">Pushes active</span>
              </button>

              <button 
                onClick={() => toast.info("MFA / PIN locks configuration opened.")}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-outline-variant/10 bg-surface-container-low/50 hover:bg-surface-container-low hover:border-outline-variant/30 text-white transition-all text-left"
              >
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-on-surface-variant" />
                  <span>Change Access Password</span>
                </div>
                <span className="text-[10px] text-[#68dba9]">Secure</span>
              </button>

              <button 
                onClick={() => toast.warning("To delete your account, contact support@agrilink.os")}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-red-500/10 bg-red-500/5 hover:bg-red-500/10 hover:border-red-500/30 text-red-400 transition-all text-left"
              >
                <div className="flex items-center gap-2">
                  <Trash2 className="h-4 w-4" />
                  <span>Request Account Deletion</span>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileSettings;