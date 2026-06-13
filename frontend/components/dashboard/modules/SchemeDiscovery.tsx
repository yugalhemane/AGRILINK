'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  MapPin, 
  Scale, 
  FileCheck,
  CheckCircle,
  HelpCircle,
  Info,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface Scheme {
  id: string;
  name: string;
  agency: string;
  benefit: string;
  description: string;
  eligibilityAcresMax: number;
  eligibleStates: string[];
  documentsNeeded: string[];
  stepsToApply: string[];
}

const MOCK_SCHEMES: Scheme[] = [
  {
    id: 'scheme-1',
    name: 'PM-KISAN Samman Nidhi',
    agency: 'Ministry of Agriculture, India',
    benefit: '₹6,000 per Year (Direct Cash Transfer)',
    description: 'An initiative providing assured income support of ₹6,000 per year in three equal installments to all landholding farmer families across the country.',
    eligibilityAcresMax: 5,
    eligibleStates: ['All States', 'Madhya Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Punjab', 'Haryana', 'Andhra Pradesh'],
    documentsNeeded: ['Aadhaar Card', 'Land Ownership Records (Khatauni)', 'Bank Account Passbook', 'Mobile Number linked with Aadhaar'],
    stepsToApply: [
      'Go to PM-KISAN portal (pmkisan.gov.in).',
      'Click on New Farmer Registration under the Farmers Corner.',
      'Enter Aadhaar number and select state.',
      'Fill in the land holding details and upload documents.',
      'Submit the form for local Patwari verification.'
    ]
  },
  {
    id: 'scheme-2',
    name: 'PM Fasal Bima Yojana (Crop Insurance)',
    agency: 'Agricultural Insurance Company of India',
    benefit: 'Up to 98% Premium Subsidy (Crop Loss Insurance)',
    description: 'A comprehensive crop insurance scheme designed to support sustainable production in agriculture by providing financial protection against yield losses.',
    eligibilityAcresMax: 50,
    eligibleStates: ['All States', 'Madhya Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Gujarat'],
    documentsNeeded: ['Land Sowing Certificate', 'Land Registry Copy (7/12 Extract)', 'Bank Passbook', 'ID proof (Aadhaar/Voter ID)'],
    stepsToApply: [
      'Contact your local co-operative bank or visit pmfby.gov.in.',
      'Submit the crop sowing details verified by local agriculture authorities.',
      'Pay the nominal farmer share of premium (1.5% for Rabi, 2% for Kharif).',
      'Obtain the insurance certificate policy receipt.'
    ]
  },
  {
    id: 'scheme-3',
    name: 'Per Drop More Crop (Micro-Irrigation Subsidy)',
    agency: 'State Horticulture Departments',
    benefit: '55% to 80% Subsidy on Drip/Sprinkler Systems',
    description: 'Promoting water-use efficiency at the farm level. Small and marginal farmers get up to an 80% subsidy for setting up automated drip lines.',
    eligibilityAcresMax: 12.5,
    eligibleStates: ['Maharashtra', 'Madhya Pradesh', 'Andhra Pradesh', 'Karnataka', 'Gujarat'],
    documentsNeeded: ['Soil/Water source feasibility report', 'Land ownership document', 'Electricity Bill of pump-set', 'Drip setup quote from authorized vendor'],
    stepsToApply: [
      'Submit application on state-specific micro-irrigation portal.',
      'Horticulture inspector carries out field verification of water source.',
      'Obtain approval code and purchase equipment from registered vendors.',
      'Vendor installs drip line, and subsidy amount is disbursed directly to vendor/farmer.'
    ]
  }
];

const SchemeDiscovery = () => {
  const [stateFilter, setStateFilter] = useState('All States');
  const [farmSize, setFarmSize] = useState<number>(2.5);
  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedSchemeId(prev => (prev === id ? null : id));
  };

  const isEligible = (scheme: Scheme) => {
    const matchesState = scheme.eligibleStates.includes('All States') || scheme.eligibleStates.includes(stateFilter);
    const matchesSize = farmSize <= scheme.eligibilityAcresMax;
    return matchesState && matchesSize;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FileCheck className="h-7 w-7 text-green-600 animate-pulse" />
            Government Scheme Discovery System
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Analyze matching subsidies, sowing insurances, and equipment incentives based on your state and land records.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column: Eligibility Filter Form */}
        <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white lg:col-span-1 h-fit">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-5">
            <CardTitle className="text-base font-semibold text-gray-800">
              Your Farming Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            {/* State Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-gray-400" /> State Location
              </label>
              <select 
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-500 cursor-pointer"
              >
                <option value="All States">All States</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Punjab">Punjab</option>
                <option value="Andhra Pradesh">Andhra Pradesh</option>
              </select>
            </div>

            {/* Farm Size Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-700 flex items-center gap-1">
                  <Scale className="h-3.5 w-3.5 text-gray-400" /> Land Area Size
                </span>
                <span className="text-green-700 font-bold">{farmSize} Acres</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="25" 
                step="0.5"
                value={farmSize} 
                onChange={(e) => setFarmSize(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-[9px] text-gray-400">
                <span>0.5 Acres</span>
                <span>25 Acres</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-green-50/50 border border-green-100 text-[10px] text-gray-600 flex gap-2">
              <Info className="h-4 w-4 text-green-600 shrink-0" />
              <span>Small Farmers (&lt; 5 Acres) qualify for premium cash-back schemes and higher equipment discounts.</span>
            </div>
          </CardContent>
        </Card>

        {/* Right column: Schemes Matches List */}
        <div className="lg:col-span-2 space-y-4">
          {MOCK_SCHEMES.map((scheme) => {
            const eligible = isEligible(scheme);
            const isExpanded = expandedSchemeId === scheme.id;
            
            return (
              <Card 
                key={scheme.id}
                className={`border shadow-sm rounded-2xl bg-white overflow-hidden transition-all duration-300 ${
                  eligible 
                    ? 'border-green-100 hover:border-green-300' 
                    : 'border-gray-150 opacity-65 bg-gray-50/50'
                }`}
              >
                {/* Scheme Row Main Details */}
                <div 
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                  onClick={() => toggleExpand(scheme.id)}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        eligible 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {eligible ? 'Eligible' : 'Not Eligible'}
                      </span>
                      <span className="text-[10px] text-gray-400 font-semibold">{scheme.agency}</span>
                    </div>
                    <h3 className="font-bold text-base text-gray-900">{scheme.name}</h3>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-gray-100 pt-3 md:pt-0 shrink-0">
                    <div className="text-left md:text-right">
                      <span className="text-xs text-gray-400 block">Subsidized Benefit</span>
                      <span className="text-xs font-bold text-green-700 block mt-0.5">{scheme.benefit}</span>
                    </div>
                    <div className="text-gray-400 hover:text-gray-600">
                      {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded content details */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-gray-100 space-y-5 bg-gray-50/20 animate-[fadeIn_0.3s_ease-out]">
                    {/* Description */}
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 mb-1.5">Scheme Details</h4>
                      <p className="text-xs text-gray-650 text-gray-600 leading-relaxed">{scheme.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Documents required */}
                      <div>
                        <h4 className="text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5 text-green-600" /> Required Documents
                        </h4>
                        <ul className="space-y-1.5">
                          {scheme.documentsNeeded.map((doc, idx) => (
                            <li key={idx} className="text-[11px] text-gray-600 flex gap-1.5 items-start">
                              <span className="text-green-600 font-bold">•</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Application Steps */}
                      <div>
                        <h4 className="text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          <Info className="h-3.5 w-3.5 text-green-600" /> Step-by-Step Application
                        </h4>
                        <ol className="space-y-1.5">
                          {scheme.stepsToApply.map((step, idx) => (
                            <li key={idx} className="text-[11px] text-gray-600 flex gap-1.5 items-start">
                              <span className="font-bold text-green-700">{idx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="flex justify-end pt-3 border-t border-gray-100">
                      <Button 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700 text-white gap-1 text-[10px] font-bold h-8 px-4"
                        onClick={() => alert(`Redirecting to official scheme application server portal...`)}
                      >
                        Apply Online <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SchemeDiscovery;
