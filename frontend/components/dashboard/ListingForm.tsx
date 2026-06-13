'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Upload, X, Sprout, Calendar, MapPin, Layers, FileText, ClipboardList } from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

const ListingForm = () => {
  const { addListing, updateListing } = useApp();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    cropType: '',
    variety: '',
    quantity: '',
    unit: 'quintals',
    pricePerUnit: '',
    grade: '',
    harvestDate: '',
    location: '',
    description: '',
    images: [] as string[]
  });

  const cropTypes = [
    'Wheat', 'Rice', 'Corn', 'Barley', 'Oats', 'Millet',
    'Cotton', 'Sugarcane', 'Tea', 'Coffee',
    'Potato', 'Onion', 'Tomato', 'Cabbage', 'Carrot'
  ];

  const grades = ['Premium', 'A', 'B', 'C'];
  const units = ['quintals', 'tons', 'kg', 'bags'];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...filesArray].slice(0, 5));
      
      const urlsArray = filesArray.map(file => URL.createObjectURL(file));
      setPreviewUrls(prev => [...prev, ...urlsArray].slice(0, 5));
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.cropType) {
      toast.error('Please select a crop type');
      setIsSubmitting(false);
      return;
    }
    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      toast.error('Please enter a valid quantity');
      setIsSubmitting(false);
      return;
    }
    if (!formData.pricePerUnit || parseFloat(formData.pricePerUnit) <= 0) {
      toast.error('Please enter a valid price per unit');
      setIsSubmitting(false);
      return;
    }
    if (!formData.location.trim()) {
      toast.error('Location is required');
      setIsSubmitting(false);
      return;
    }

    try {
      const newListing = await addListing({
        farmerId: user!.id,
        farmerName: user!.name,
        ...formData,
        quantity: parseFloat(formData.quantity),
        pricePerUnit: parseFloat(formData.pricePerUnit),
        status: 'active',
        contactPhone: user!.phone || user!.email,
        images: []
      });

      if (selectedFiles.length > 0) {
        const token = localStorage.getItem("agrilink-token");
        const uploadData = new FormData();
        selectedFiles.forEach(file => uploadData.append("images", file));
        
        const uploadRes = await fetch(`${API_BASE}/api/listings/${newListing.id}/upload`, {
          method: "POST",
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          },
          body: uploadData
        });
        
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          if (data.listing) {
            updateListing(newListing.id, { images: data.listing.images });
          }
        }
      }

      toast.success('Listing created successfully!');
      
      // Reset form
      setFormData({
        cropType: '',
        variety: '',
        quantity: '',
        unit: 'quintals',
        pricePerUnit: '',
        grade: '',
        harvestDate: '',
        location: '',
        description: '',
        images: []
      });
      setSelectedFiles([]);
      setPreviewUrls(prev => {
        prev.forEach(url => URL.revokeObjectURL(url));
        return [];
      });
    } catch (error) {
      toast.error('Failed to create listing');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full glass-card border border-outline-variant/20 rounded-3xl overflow-hidden animate-fadeIn pb-8">
      <CardHeader className="p-6 border-b border-outline-variant/10">
        <CardTitle className="font-outfit text-2xl font-extrabold text-white flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-[#68dba9]" />
          Create New Commodity Listing
        </CardTitle>
        <p className="text-xs text-on-surface-variant font-inter mt-1">
          Register your harvest details for automated crop quality checks and market sifting.
        </p>
      </CardHeader>
      
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Section 1: Crop Identity */}
          <div className="space-y-4">
            <h3 className="font-outfit font-bold text-sm text-[#68dba9] tracking-wider uppercase">1. Crop Commodity Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label htmlFor="cropType" className="text-xs font-bold text-on-surface-variant">Crop Type *</Label>
                <Select value={formData.cropType} onValueChange={(value) => handleInputChange('cropType', value)}>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 text-on-surface rounded-xl text-xs font-inter focus:ring-0">
                    <SelectValue placeholder="Select crop commodity" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-on-surface">
                    {cropTypes.map(crop => (
                      <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="variety" className="text-xs font-bold text-on-surface-variant">Variety / Hybrid Strain</Label>
                <Input
                  id="variety"
                  placeholder="e.g., Basmati 1121"
                  value={formData.variety}
                  onChange={(e) => handleInputChange('variety', e.target.value)}
                  className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Volume & Telemetry */}
          <div className="space-y-4 pt-2 border-t border-outline-variant/10">
            <h3 className="font-outfit font-bold text-sm text-[#68dba9] tracking-wider uppercase">2. Quantity & Sourcing Index</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <Label htmlFor="quantity" className="text-xs font-bold text-on-surface-variant">Total Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="50"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', e.target.value)}
                  required
                  className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="unit" className="text-xs font-bold text-on-surface-variant">Unit Metric</Label>
                <Select value={formData.unit} onValueChange={(value) => handleInputChange('unit', value)}>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 text-on-surface rounded-xl text-xs font-inter focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-on-surface">
                    {units.map(unit => (
                      <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="pricePerUnit" className="text-xs font-bold text-on-surface-variant">Price per {formData.unit} (₹) *</Label>
                <Input
                  id="pricePerUnit"
                  type="number"
                  placeholder="2100"
                  value={formData.pricePerUnit}
                  onChange={(e) => handleInputChange('pricePerUnit', e.target.value)}
                  required
                  className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Parameters & Logistics */}
          <div className="space-y-4 pt-2 border-t border-outline-variant/10">
            <h3 className="font-outfit font-bold text-sm text-[#68dba9] tracking-wider uppercase">3. Crop Parameters & Harvest Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label htmlFor="grade" className="text-xs font-bold text-on-surface-variant">Self-Assessed Grade</Label>
                <Select value={formData.grade} onValueChange={(value) => handleInputChange('grade', value)}>
                  <SelectTrigger className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 text-on-surface rounded-xl text-xs font-inter focus:ring-0">
                    <SelectValue placeholder="Select quality grade" />
                  </SelectTrigger>
                  <SelectContent className="bg-surface-container border-outline-variant/20 text-on-surface">
                    {grades.map(grade => (
                      <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="harvestDate" className="text-xs font-bold text-on-surface-variant">Harvest Date</Label>
                <Input
                  id="harvestDate"
                  type="date"
                  value={formData.harvestDate}
                  onChange={(e) => handleInputChange('harvestDate', e.target.value)}
                  className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Location & Notes */}
          <div className="space-y-4 pt-2 border-t border-outline-variant/10">
            <h3 className="font-outfit font-bold text-sm text-[#68dba9] tracking-wider uppercase">4. Sourcing Location & Description</h3>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-1.5">
                <Label htmlFor="location" className="text-xs font-bold text-on-surface-variant">Dispatch Location (City, State) *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Ludhiana, Punjab"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                  className="h-11 bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-bold text-on-surface-variant">Commodity description & storage conditions</Label>
                <Textarea
                  id="description"
                  placeholder="Describe crop moisture content, grain purity, storage silo parameters, etc."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="bg-surface-container-low/50 border border-outline-variant/20 hover:border-outline-variant/40 focus:border-[#68dba9]/50 text-on-surface rounded-xl text-xs font-inter focus:ring-0"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Gallery uploads */}
          <div className="space-y-4 pt-2 border-t border-outline-variant/10">
            <h3 className="font-outfit font-bold text-sm text-[#68dba9] tracking-wider uppercase">5. Batch visual documentation</h3>
            <div className="space-y-1.5">
              <Label htmlFor="image-upload" className="text-xs font-bold text-on-surface-variant cursor-pointer">
                Crop Gallery (Max 5 Images)
              </Label>
              
              <div className="border-2 border-dashed border-outline-variant/30 rounded-2xl p-6 text-center hover:bg-surface-container-low/30 hover:border-[#68dba9]/40 transition-colors relative">
                <input
                  id="image-upload"
                  type="file"
                  multiple
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  disabled={previewUrls.length >= 5}
                />
                <Upload className="mx-auto h-12 w-12 text-on-surface-variant mb-2 opacity-50" />
                <p className="text-on-surface text-sm font-bold">Drag and drop or click to upload crop photos</p>
                <p className="text-xs text-on-surface-variant mt-1 font-inter">Supported file formats: JPG, PNG (Max 5 files)</p>
              </div>
              
              {previewUrls.length > 0 && (
                <div className="grid grid-cols-5 gap-4 mt-4">
                  {previewUrls.map((url, index) => (
                    <div key={index} className="relative aspect-square border border-outline-variant/20 rounded-xl overflow-hidden bg-surface-container-lowest">
                      <img src={url} alt="preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute top-1.5 right-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-outline-variant/10">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-[#68dba9] hover:bg-[#68dba9]/90 text-[#003825] font-extrabold rounded-xl h-12 text-sm shadow-lg shadow-[#68dba9]/10"
              size="lg"
            >
              {isSubmitting ? 'Registering Harvest...' : 'Publish Listing'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ListingForm;