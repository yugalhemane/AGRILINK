'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, CheckCircle, AlertCircle, Clock, Star, Upload } from 'lucide-react';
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
  const [selectedCheck, setSelectedCheck] = useState<QualityCheck | null>(null);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-amber-100 text-amber-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'scheduled': return <Clock className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      case 'failed': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600';
      case 'B': return 'text-blue-600';
      case 'C': return 'text-amber-600';
      default: return 'text-gray-600';
    }
  };

  const requestQualityCheck = () => {
    toast.success('Quality check requested successfully!');
    setShowRequestForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quality Assurance</h2>
          <p className="text-gray-600">Certified quality checks for your crops</p>
        </div>
        <Button 
          onClick={() => setShowRequestForm(true)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Shield className="mr-2 h-4 w-4" />
          Request Quality Check
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Shield className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-gray-600">Total Checks</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">8</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Star className="h-8 w-8 text-amber-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">89%</p>
              <p className="text-sm text-gray-600">Avg Score</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <AlertCircle className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Checks List */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quality Check History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {qualityChecks.map((check) => (
                <Card 
                  key={check.id} 
                  className="border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedCheck(check)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{check.cropType}</h3>
                        <p className="text-sm text-gray-600">by {check.farmerName}</p>
                      </div>
                      <Badge className={getStatusColor(check.status)}>
                        {getStatusIcon(check.status)}
                        <span className="ml-1">{check.status}</span>
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Request Date:</span>
                        <span>{new Date(check.requestDate).toLocaleDateString()}</span>
                      </div>
                      
                      {check.status === 'completed' && (
                        <>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Grade:</span>
                            <span className={`font-semibold ${getGradeColor(check.grade)}`}>
                              Grade {check.grade}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Overall Score:</span>
                            <span className="font-semibold text-green-600">{check.overallScore}%</span>
                          </div>
                        </>
                      )}
                      
                      {check.inspector && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Inspector:</span>
                          <span>{check.inspector}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quality Check Details */}
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedCheck ? 'Quality Check Details' : 'Select a Quality Check'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedCheck ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{selectedCheck.cropType}</h3>
                  <Badge className={getStatusColor(selectedCheck.status)}>
                    {selectedCheck.status}
                  </Badge>
                </div>

                {selectedCheck.status === 'completed' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-600">Grade</p>
                        <p className={`text-lg font-bold ${getGradeColor(selectedCheck.grade)}`}>
                          {selectedCheck.grade}
                        </p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-600">Overall Score</p>
                        <p className="text-lg font-bold text-green-600">{selectedCheck.overallScore}%</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Moisture Content:</span>
                        <span className="font-medium">{selectedCheck.moistureContent}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Purity:</span>
                        <span className="font-medium">{selectedCheck.purity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Foreign Matter:</span>
                        <span className="font-medium">{selectedCheck.foreignMatter}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Damaged Grains:</span>
                        <span className="font-medium">{selectedCheck.damagedGrains}%</span>
                      </div>
                    </div>

                    {selectedCheck.certification && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-600">Certification</p>
                        <p className="font-semibold text-green-700">{selectedCheck.certification}</p>
                      </div>
                    )}
                  </>
                )}

                {selectedCheck.notes && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Inspector Notes:</p>
                    <p className="text-sm bg-gray-50 p-3 rounded-lg">{selectedCheck.notes}</p>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1">
                    Download Certificate
                  </Button>
                  {selectedCheck.status === 'completed' && (
                    <Button className="flex-1 bg-green-600 hover:bg-green-700">
                      Share Certificate
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Shield className="mx-auto h-12 w-12 mb-2" />
                <p>Select a quality check to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Request Quality Check Modal */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Request Quality Check</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Select Listing</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a listing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Wheat - 50 quintals</SelectItem>
                    <SelectItem value="2">Rice - 25 quintals</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Preferred Date</Label>
                <Input type="date" />
              </div>

              <div className="space-y-2">
                <Label>Special Instructions</Label>
                <Textarea 
                  placeholder="Any specific requirements or notes..."
                  rows={3}
                />
              </div>

              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowRequestForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={requestQualityCheck}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Request Check
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default QualityAssurance;