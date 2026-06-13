'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  FlaskConical, 
  Info, 
  RefreshCw, 
  Calendar,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface NutrientBenchmark {
  n: number;
  p: number;
  k: number;
  optimalNPKRatio: string;
  advice: string;
}

const CROP_BENCHMARKS: Record<string, NutrientBenchmark> = {
  rice: {
    n: 100,
    p: 60,
    k: 60,
    optimalNPKRatio: "5:3:3",
    advice: "Rice crops require high Nitrogen in early tillering. Keep water level consistent when applying urea."
  },
  wheat: {
    n: 120,
    p: 60,
    k: 40,
    optimalNPKRatio: "6:3:2",
    advice: "Wheat needs high Phosphorus for root growth. Ensure basal application of DAP at sowing."
  },
  maize: {
    n: 150,
    p: 75,
    k: 60,
    optimalNPKRatio: "5:2.5:2",
    advice: "Maize is a heavy nutrient feeder. Supplement with secondary trace elements zinc and boron."
  },
  potatoes: {
    n: 120,
    p: 80,
    k: 120,
    optimalNPKRatio: "3:2:3",
    advice: "Potatoes have high potassium demands to build starch and tuber sizes. Apply muriate of potash."
  },
  cotton: {
    n: 80,
    p: 40,
    k: 40,
    optimalNPKRatio: "4:2:2",
    advice: "Cotton requires balanced potash during boll development to prevent premature flower drop."
  }
};

const SoilAdvisor = () => {
  const [crop, setCrop] = useState<string>('wheat');
  const [soilType, setSoilType] = useState<string>('loam');
  const [nVal, setNVal] = useState<number>(45);
  const [pVal, setPVal] = useState<number>(55);
  const [kVal, setKVal] = useState<number>(25);
  const [results, setResults] = useState<any | null>(null);

  const calculateAdvisory = () => {
    const target = CROP_BENCHMARKS[crop];
    
    // Deviation calculations
    const nDiff = target.n - nVal;
    const pDiff = target.p - pVal;
    const kDiff = target.k - kVal;

    // Fertilizer suggestions
    const suggestions: Array<{ name: string; quantity: string; timing: string }> = [];

    if (nDiff > 0) {
      const ureaNeeded = Math.round(nDiff * 2.17);
      suggestions.push({
        name: "Urea (46-0-0)",
        quantity: `${ureaNeeded} kg per Acre`,
        timing: "Apply 40% basal, 30% after 25 days, and 30% after 50 days from sowing."
      });
    }
    if (pDiff > 0) {
      const dapNeeded = Math.round(pDiff * 2.17);
      suggestions.push({
        name: "Diammonium Phosphate - DAP (18-46-0)",
        quantity: `${dapNeeded} kg per Acre`,
        timing: "Apply 100% as basal dose during final soil preparation before sowing."
      });
    }
    if (kDiff > 0) {
      const mopNeeded = Math.round(kDiff * 1.67);
      suggestions.push({
        name: "Muriate of Potash - MOP (0-0-60)",
        quantity: `${mopNeeded} kg per Acre`,
        timing: "Apply 50% basal and 50% during crop flowering stage."
      });
    }

    if (suggestions.length === 0) {
      suggestions.push({
        name: "Organic Compost / Farmyard Manure",
        quantity: "2 Tons per Acre",
        timing: "Apply as top dressing to maintain existing soil organic carbon index."
      });
    }

    setResults({
      target,
      nDiff,
      pDiff,
      kDiff,
      suggestions,
      organicManure: "Add 1.5 Tons of decomposing Farm Yard Manure (FYM) to improve microbial activities."
    });
    toast.success("NPK formulation prescription calculated!");
  };

  const getStatusColor = (val: number, target: number) => {
    const ratio = val / target;
    if (ratio < 0.6) return 'bg-red-500';
    if (ratio < 0.9) return 'bg-amber-400';
    if (ratio <= 1.2) return 'bg-[#68dba9]';
    return 'bg-[#8083ff]';
  };

  const getStatusLabel = (val: number, target: number) => {
    const ratio = val / target;
    if (ratio < 0.6) return 'Severe Deficit';
    if (ratio < 0.9) return 'Deficient';
    if (ratio <= 1.2) return 'Optimal';
    return 'Excess';
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Page Header */}
      <div className="glass-card p-6 rounded-3xl border border-outline-variant/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <FlaskConical className="h-7 w-7 text-[#68dba9] animate-pulse" />
            Soil Nutrient & Fertilizer Advisor
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Input soil test results to compute customized N-P-K ratios and calendar-based fertilizer plans.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Nutrient input Panel */}
        <div className="lg:col-span-4 glass-card rounded-3xl border border-outline-variant/20 overflow-hidden flex flex-col justify-between">
          <div className="p-6 border-b border-outline-variant/15 bg-surface-container-low/20">
            <h3 className="font-outfit text-base font-bold text-white">
              Soil Parameters Formulation
            </h3>
          </div>
          
          <div className="p-6 space-y-4 font-inter text-xs flex-grow">
            {/* Target Crop Select */}
            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">Target Crop to Grow</label>
              <select 
                value={crop}
                onChange={(e) => { setCrop(e.target.value); setResults(null); }}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#68dba9] capitalize text-white"
              >
                {Object.keys(CROP_BENCHMARKS).map((c) => (
                  <option key={c} value={c} className="bg-[#10131c]">{c}</option>
                ))}
              </select>
            </div>

            {/* Soil Type Select */}
            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-semibold block px-0.5">Soil Texture</label>
              <select 
                value={soilType}
                onChange={(e) => { setSoilType(e.target.value); setResults(null); }}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#68dba9] capitalize text-white"
              >
                <option value="loam" className="bg-[#10131c]">Loam Soil (Fertile/Alluvial)</option>
                <option value="clay" className="bg-[#10131c]">Clay Soil (Heavy Retention)</option>
                <option value="sandy" className="bg-[#10131c]">Sandy Soil (High Drainage)</option>
                <option value="black" className="bg-[#10131c]">Black Soil (Cotton Regur)</option>
                <option value="red" className="bg-[#10131c]">Red Soil (Iron-rich)</option>
              </select>
            </div>

            <div className="border-t border-outline-variant/15 my-4"></div>

            {/* Nitrogen Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                <span className="text-red-400">Nitrogen (N)</span>
                <span className="text-white">{nVal} mg/kg</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="200" 
                value={nVal} 
                onChange={(e) => { setNVal(Number(e.target.value)); setResults(null); }}
                className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-red-400"
              />
            </div>

            {/* Phosphorus Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                <span className="text-[#8083ff]">Phosphorus (P)</span>
                <span className="text-white">{pVal} mg/kg</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="120" 
                value={pVal} 
                onChange={(e) => { setPVal(Number(e.target.value)); setResults(null); }}
                className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-[#8083ff]"
              />
            </div>

            {/* Potassium Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                <span className="text-[#c0c1ff]">Potassium (K)</span>
                <span className="text-white">{kVal} mg/kg</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="200" 
                value={kVal} 
                onChange={(e) => { setKVal(Number(e.target.value)); setResults(null); }}
                className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-[#c0c1ff]"
              />
            </div>
          </div>

          <div className="p-6 border-t border-outline-variant/15">
            <button 
              className="w-full h-11 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-outfit font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 text-xs"
              onClick={calculateAdvisory}
            >
              Analyze & Prescribe <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Advisory Report Outputs */}
        <div className="lg:col-span-8 space-y-6">
          {!results ? (
            <div className="glass-card rounded-3xl border border-outline-variant/20 h-full flex flex-col items-center justify-center p-12 text-center min-h-[350px]">
              <FlaskConical className="h-16 w-16 text-on-surface-variant/30 mb-4 animate-pulse" />
              <h3 className="font-outfit text-base font-bold text-white mb-1">Compute Diagnostic Advisory</h3>
              <p className="text-on-surface-variant text-xs max-w-sm leading-normal">
                Enter your farm's nitrogen, phosphorus, and potash parameters to create a target fertilization schedule.
              </p>
            </div>
          ) : (
            <div className="space-y-6 animate-fadeIn">
              {/* Nutrient Deviation Graph Card */}
              <div className="glass-card rounded-3xl border border-outline-variant/20 p-6">
                <h3 className="font-outfit text-base font-bold text-white mb-4">Nutrient Index Profile vs Target Optimal</h3>
                
                <div className="space-y-5 font-inter text-xs">
                  {/* Nitrogen Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">Nitrogen (N)</span>
                      <span className="text-on-surface-variant text-[11px]">
                        Current: <strong>{nVal}</strong> / Target: <strong>{results.target.n} mg/kg</strong>
                      </span>
                    </div>
                    <div className="w-full bg-surface-container rounded-full h-3 relative overflow-hidden flex">
                      <div 
                        className={`h-full ${getStatusColor(nVal, results.target.n)} transition-all duration-500 rounded-full`}
                        style={{ width: `${Math.min((nVal / results.target.n) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-on-surface-variant/50">0 mg/kg</span>
                      <span className={`font-bold ${
                        nVal < results.target.n ? 'text-red-400' : 'text-[#68dba9]'
                      }`}>
                        Status: {getStatusLabel(nVal, results.target.n)}
                      </span>
                    </div>
                  </div>

                  {/* Phosphorus Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">Phosphorus (P)</span>
                      <span className="text-on-surface-variant text-[11px]">
                        Current: <strong>{pVal}</strong> / Target: <strong>{results.target.p} mg/kg</strong>
                      </span>
                    </div>
                    <div className="w-full bg-surface-container rounded-full h-3 relative overflow-hidden flex">
                      <div 
                        className={`h-full ${getStatusColor(pVal, results.target.p)} transition-all duration-500 rounded-full`}
                        style={{ width: `${Math.min((pVal / results.target.p) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-on-surface-variant/50">0 mg/kg</span>
                      <span className={`font-bold ${
                        pVal < results.target.p ? 'text-red-400' : 'text-[#68dba9]'
                      }`}>
                        Status: {getStatusLabel(pVal, results.target.p)}
                      </span>
                    </div>
                  </div>

                  {/* Potassium Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">Potassium (K)</span>
                      <span className="text-on-surface-variant text-[11px]">
                        Current: <strong>{kVal}</strong> / Target: <strong>{results.target.k} mg/kg</strong>
                      </span>
                    </div>
                    <div className="w-full bg-surface-container rounded-full h-3 relative overflow-hidden flex">
                      <div 
                        className={`h-full ${getStatusColor(kVal, results.target.k)} transition-all duration-500 rounded-full`}
                        style={{ width: `${Math.min((kVal / results.target.k) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-on-surface-variant/50">0 mg/kg</span>
                      <span className={`font-bold ${
                        kVal < results.target.k ? 'text-red-400' : 'text-[#68dba9]'
                      }`}>
                        Status: {getStatusLabel(kVal, results.target.k)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-6 text-[10px] border-t border-outline-variant/15 pt-4 text-on-surface-variant">
                  <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-red-500"></span> Deficit (&lt;60%)</div>
                  <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400"></span> Mild deficit</div>
                  <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#68dba9]"></span> Optimal (90%-120%)</div>
                  <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#8083ff]"></span> Excess (&gt;120%)</div>
                </div>
              </div>

              {/* Fertilizer Dosage & Schedule Card */}
              <div className="glass-card rounded-3xl border border-outline-variant/20 p-6">
                <h3 className="font-outfit text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#68dba9]" />
                  Prescribed Fertilization Schedule
                </h3>

                <div className="space-y-4 font-inter text-xs">
                  {results.suggestions.map((sug: any, idx: number) => (
                    <div 
                      key={idx} 
                      className="p-4 rounded-2xl border border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-bold text-white">{sug.name}</span>
                        <span className="text-[10px] bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 px-3 py-1 rounded-full font-bold">
                          {sug.quantity}
                        </span>
                      </div>
                      <p className="text-on-surface-variant text-[11px] mt-2 flex items-start gap-2">
                        <Info className="h-4 w-4 text-[#68dba9] shrink-0 mt-0.5" />
                        <span>{sug.timing}</span>
                      </p>
                    </div>
                  ))}

                  <div className="p-4 rounded-2xl bg-[#68dba9]/5 border border-[#68dba9]/10 text-on-surface-variant">
                    <strong className="text-[#68dba9]">Organic Base Enhancement:</strong> {results.organicManure}
                  </div>
                </div>
              </div>

              {/* Agronomic Context Tip */}
              <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex gap-3 items-start">
                <AlertCircle className="h-5 w-5 text-[#68dba9] shrink-0 mt-0.5" />
                <div className="font-inter text-xs">
                  <h4 className="font-bold text-white capitalize">{crop} Advisory Alert</h4>
                  <p className="text-on-surface-variant mt-1 leading-relaxed">{results.target.advice}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SoilAdvisor;
