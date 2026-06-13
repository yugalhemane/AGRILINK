'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, CheckCircle, AlertCircle, Clock, Star, Upload, Award, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

interface QualityCheck {
  id: string;
  listingId: string;
  cropType: string;
  farmerName: string;
  requestDate: string;
  status: 'pending' | 'scheduled' | 'completed' | 'failed';
  inspector: string;
  grade: string;
  moistureContent: number;
  purity: number;
  foreignMatter: number;
  damagedGrains: number;
  overallScore: number;
  certification: string;
  notes: string;
  images: string[];
}

const mockQualityChecks: QualityCheck[] = [
  {
    id: '1',
    listingId: '1',
    cropType: 'Wheat',
    farmerName: 'Rajesh Kumar',
    requestDate: '2024-01-20',
    status: 'completed',
    inspector: 'Dr. Amit Sharma',
    grade: 'A',
    moistureContent: 12.5,
    purity: 98.2,
    foreignMatter: 1.8,
    damagedGrains: 2.1,
    overallScore: 92,
    certification: 'AGMARK Grade A',
    notes: 'Excellent quality wheat with minimal foreign matter. Suitable for premium markets.',
    images: ['https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg']
  },
  {
    id: '2',
    listingId: '2',
    cropType: 'Rice',
    farmerName: 'Suresh Patel',
    requestDate: '2024-01-22',
    status: 'scheduled',
    inspector: 'Dr. Priya Singh',
    grade: '',
    moistureContent: 0,
    purity: 0,
    foreignMatter: 0,
    damagedGrains: 0,
    overallScore: 0,
    certification: '',
    notes: 'Quality inspection scheduled for tomorrow at 10:00 AM',
    images: []
  }
];

const QualityAssurance = () => {
  const [qualityChecks, setQualityChecks] = useState(mockQualityChecks);
  const [selectedCheck, setSelectedCheck] = useState<QualityCheck | null>(mockQualityChecks[0]);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20';
      case 'scheduled': return 'bg-[#c0c1ff]/10 text-[#c0c1ff] border border-[#c0c1ff]/20';
      case 'pending': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'failed': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-surface-container-high text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-3.5 w-3.5" />;
      case 'scheduled': return <Clock className="h-3.5 w-3.5" />;
      case 'pending': return <AlertCircle className="h-3.5 w-3.5" />;
      case 'failed': return <ShieldAlert className="h-3.5 w-3.5" />;
      default: return <Clock className="h-3.5 w-3.5" />;
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-[#7dffa2]';
      case 'B': return 'text-[#c0c1ff]';
      case 'C': return 'text-amber-400';
      default: return 'text-white';
    }
  };

  const requestQualityCheck = () => {
    toast.success('Quality check requested successfully! Regional inspector assigned.');
    setShowRequestForm(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-outfit text-3xl font-extrabold text-white">Quality Inspection Shield</h2>
          <p className="text-sm text-on-surface-variant mt-1 font-inter">
            Audit biochemical parameters, moisture contents, and assign certified AGMARK quality ratings.
          </p>
        </div>
        <button 
          onClick={() => setShowRequestForm(true)}
          className="px-5 py-2.5 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-inter font-bold rounded-xl shadow-lg shadow-[#68dba9]/10 hover:opacity-95 transition-all self-start sm:self-auto flex items-center gap-1.5 text-sm"
        >
          <Shield className="h-4 w-4" />
          Request Quality Audit
        </button>
      </div>

      {/* Telemetry Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Total Audits</div>
          <div className="text-3xl font-outfit font-extrabold text-white">12</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <CheckCircle className="w-3.5 h-3.5" /> All facilities active
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Completed</div>
          <div className="text-3xl font-outfit font-extrabold text-white">8</div>
          <div className="text-[10px] text-[#68dba9] mt-1.5 flex items-center gap-0.5">
            <Shield className="w-3.5 h-3.5" /> Escrow locks cleared
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Average Purity</div>
          <div className="text-3xl font-outfit font-extrabold text-[#7dffa2]">94.2%</div>
          <div className="text-[10px] text-on-surface-variant mt-1.5 font-bold">
            Grade A standard median
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-outline-variant/20">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">Pending Field Audit</div>
          <div className="text-3xl font-outfit font-extrabold text-amber-400">2</div>
          <div className="text-[10px] text-amber-400 mt-1.5 flex items-center gap-0.5">
            <Clock className="w-3.5 h-3.5" /> Inspector dispatch ready
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column history list */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-outfit font-bold text-lg text-white mb-2 flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#68dba9]" />
            Inspection Records
          </h3>
          <div className="space-y-4">
            {qualityChecks.map((check) => (
              <div 
                key={check.id} 
                className={`glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5 cursor-pointer hover:border-[#68dba9]/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${selectedCheck?.id === check.id ? 'border-[#68dba9]/40 bg-[#68dba9]/5' : ''}`}
                onClick={() => setSelectedCheck(check)}
              >
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="font-outfit font-bold text-base text-white">{check.cropType} Audit</h4>
                      <p className="text-xs text-on-surface-variant font-inter mt-0.5">Farmer: <strong className="text-white">{check.farmerName}</strong></p>
                    </div>
                    <Badge className={`px-2 py-0.5 rounded-md text-[9px] uppercase font-bold flex items-center gap-1.5 ${getStatusColor(check.status)}`}>
                      {getStatusIcon(check.status)}
                      {check.status}
                    </Badge>
                  </div>

                  <div className="space-y-2.5 font-inter text-xs text-on-surface-variant">
                    <div className="flex justify-between">
                      <span>Request Lodged:</span>
                      <strong className="text-white">{new Date(check.requestDate).toLocaleDateString()}</strong>
                    </div>
                    {check.status === 'completed' && (
                      <>
                        <div className="flex justify-between">
                          <span>Quality Clearance Grade:</span>
                          <strong className={`font-bold ${getGradeColor(check.grade)}`}>
                            Grade {check.grade}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Audit Confidence:</span>
                          <strong className="text-[#68dba9]">{check.overallScore}% overall</strong>
                        </div>
                      </>
                    )}
                    {check.inspector && (
                      <div className="flex justify-between border-t border-outline-variant/10 pt-2">
                        <span>Inspector Assigned:</span>
                        <strong className="text-white">{check.inspector}</strong>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column details view */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-outfit font-bold text-lg text-white mb-2 flex items-center gap-2">
            <Award className="h-5 w-5 text-[#68dba9]" />
            Inspection Analysis Board
          </h3>

          <div className="glass-card rounded-3xl p-6 border border-outline-variant/20 bg-surface-container-low/40">
            {selectedCheck ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-outline-variant/10">
                  <div>
                    <h3 className="font-outfit font-bold text-lg text-white">{selectedCheck.cropType} Quality Metrics</h3>
                    <p className="text-xs text-on-surface-variant font-mono mt-0.5">AUDIT ID: QA-{selectedCheck.id}</p>
                  </div>
                  <Badge className={`px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold flex items-center gap-1.5 ${getStatusColor(selectedCheck.status)}`}>
                    {getStatusIcon(selectedCheck.status)}
                    {selectedCheck.status}
                  </Badge>
                </div>

                {selectedCheck.status === 'completed' ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-background/40 p-4 rounded-xl border border-outline-variant/10">
                        <span className="text-xs text-on-surface-variant block mb-1">Clearance Grade</span>
                        <span className={`text-xl font-outfit font-extrabold ${getGradeColor(selectedCheck.grade)}`}>
                          Grade {selectedCheck.grade}
                        </span>
                      </div>
                      <div className="bg-background/40 p-4 rounded-xl border border-outline-variant/10">
                        <span className="text-xs text-on-surface-variant block mb-1">Overall Purity Score</span>
                        <span className="text-xl font-outfit font-extrabold text-[#68dba9]">{selectedCheck.overallScore}%</span>
                      </div>
                    </div>

                    <div className="space-y-3 font-inter text-xs text-on-surface-variant">
                      <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                        <span>Moisture Content Percentage</span>
                        <strong className="text-white">{selectedCheck.moistureContent}%</strong>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                        <span>Organic Crop Purity</span>
                        <strong className="text-white">{selectedCheck.purity}%</strong>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                        <span>Foreign Matter Deviation</span>
                        <strong className="text-white">{selectedCheck.foreignMatter}%</strong>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span>Damaged Grain Anomaly Rate</span>
                        <strong className="text-white">{selectedCheck.damagedGrains}%</strong>
                      </div>
                    </div>

                    {selectedCheck.certification && (
                      <div className="bg-[#68dba9]/5 p-4 rounded-xl border border-[#68dba9]/20 flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-[#68dba9] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-on-surface-variant font-medium">Certified Clearance License</p>
                          <p className="font-outfit font-bold text-[#68dba9] text-sm mt-0.5">{selectedCheck.certification}</p>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="bg-surface-container/60 p-6 rounded-2xl border border-outline-variant/10 text-center space-y-3">
                    <Clock className="h-10 w-10 text-[#c0c1ff] mx-auto animate-pulse" />
                    <h4 className="font-outfit font-bold text-white text-base">Awaiting Inspector Dispatch</h4>
                    <p className="text-xs text-on-surface-variant font-inter max-w-xs mx-auto leading-relaxed">
                      This inspection audit is scheduled for tomorrow at 10:00 AM. The regional agronomist inspector will input biochemical reports upon testing.
                    </p>
                  </div>
                )}

                {selectedCheck.notes && (
                  <div>
                    <Label className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-2 block">Inspector Notes</Label>
                    <p className="text-xs font-inter leading-relaxed bg-background/40 p-4 rounded-2xl border border-outline-variant/10 text-on-surface-variant">
                      "{selectedCheck.notes}"
                    </p>
                  </div>
                )}

                {selectedCheck.status === 'completed' && (
                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outline" 
                      onClick={() => toast.success('Downloading Quality Certificate statement...')}
                      className="flex-1 border-outline-variant/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/5 text-white rounded-xl font-bold h-11 text-xs"
                    >
                      Download PDF
                    </Button>
                    <Button 
                      onClick={() => toast.success('Certificate shared with buyer escrow portal')}
                      className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-11 text-xs shadow-lg shadow-[#68dba9]/10"
                    >
                      Share License
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-on-surface-variant">
                <Shield className="mx-auto h-12 w-12 text-on-surface-variant mb-4 opacity-50" />
                <h4 className="font-outfit font-bold text-white text-base">Select Quality Record</h4>
                <p className="text-xs text-on-surface-variant font-inter max-w-xs mx-auto mt-1 leading-relaxed">
                  Select a crop inspection ledger row from the left panel to query chemical analysis reports.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Request Quality Check Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="glass-card w-full max-w-md border border-outline-variant/20 rounded-3xl shadow-2xl p-6 space-y-5">
            <h3 className="font-outfit font-bold text-xl text-white pb-3 border-b border-outline-variant/10">
              Request Quality Check
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Sourced Crop Listing</Label>
                <Select>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 text-white rounded-xl text-xs font-inter">
                    <SelectValue placeholder="Select crop lot" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-white">
                    <SelectItem value="1">Wheat - 50 quintals</SelectItem>
                    <SelectItem value="2">Rice - 25 quintals</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Target Audit Date</Label>
                <Input 
                  type="date" 
                  className="h-11 bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-on-surface-variant">Audit Instructions</Label>
                <Textarea 
                  placeholder="Specify any chemical or storage attributes you wish the agronomist field inspector to review..."
                  rows={3}
                  className="bg-surface-container-low/50 border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-white rounded-xl text-xs font-inter"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setShowRequestForm(false)}
                className="flex-1 border-outline-variant/20 hover:border-outline-variant/40 hover:bg-surface-container-high text-white rounded-xl font-bold h-11"
              >
                Cancel
              </Button>
              <Button 
                onClick={requestQualityCheck}
                className="flex-1 bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-11 shadow-lg shadow-[#68dba9]/10"
              >
                Confirm Request
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityAssurance;