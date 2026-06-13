'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  RefreshCw, 
  History,
  Leaf,
  Droplet,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface DiagnosticResult {
  disease: string;
  scientificName: string;
  confidence: number;
  description: string;
  symptoms: string[];
  organicTreatment: string[];
  chemicalTreatment: string[];
  severity: 'low' | 'medium' | 'high';
}

const MOCK_DIAGNOSES: Record<string, DiagnosticResult> = {
  tomato: {
    disease: 'Late Blight (Phytophthora infestans)',
    scientificName: 'Phytophthora infestans',
    confidence: 94,
    description: 'Late blight is a devastating disease of potato and tomato crops. It is caused by the oomycete pathogen Phytophthora infestans, which thrives in wet, cool weather conditions.',
    symptoms: [
      'Dark water-soaked spots on leaves that turn brown/black.',
      'White cottony fungal growth on leaf undersides in humid conditions.',
      'Large firm brown lesions on fruits.'
    ],
    organicTreatment: [
      'Apply Copper-based fungicides before disease spreads.',
      'Remove and destroy infected plants immediately; do not compost them.',
      'Improve airflow by pruning and using drip irrigation to keep leaves dry.'
    ],
    chemicalTreatment: [
      'Apply Chlorothalonil or Mancozeb preventative sprays.',
      'Use systemic fungicides containing Metalaxyl if disease is in early stages.'
    ],
    severity: 'high'
  },
  wheat: {
    disease: 'Yellow Rust (Puccinia striiformis)',
    scientificName: 'Puccinia striiformis f. sp. tritici',
    confidence: 88,
    description: 'Yellow rust (also known as stripe rust) is a major fungal disease of wheat. It appears as yellow-orange stripes of pustules on leaves, reducing photosynthesis and crop yield.',
    symptoms: [
      'Linear rows of bright yellow-orange pustules on leaves.',
      'Powdery yellow spores rubbing off on fingers.',
      'Premature leaf death and shriveled grains.'
    ],
    organicTreatment: [
      'Sow rust-resistant wheat varieties (e.g., DBW 187 or HD 3226).',
      'Use biological control agents like Bacillus subtilis.',
      'Practice crop rotation with non-host leguminous crops.'
    ],
    chemicalTreatment: [
      'Spray Triazole-based fungicides (e.g., Propiconazole or Tebuconazole).',
      'Apply Strobilurin class chemicals at the first sign of rust stripes.'
    ],
    severity: 'medium'
  },
  cotton: {
    disease: 'Bacterial Blight (Xanthomonas citri)',
    scientificName: 'Xanthomonas citri pv. malvacearum',
    confidence: 91,
    description: 'Bacterial blight of cotton, also called angular leaf spot, is a bacterial disease causing significant leaf loss and boll rotting in warm, wet climates.',
    symptoms: [
      'Angular, water-soaked leaf spots bordered by veins.',
      'Dark reddish-brown spots on bolls leading to rot.',
      'Black lesions on stems ("blackarm" phase).'
    ],
    organicTreatment: [
      'Treat seeds with hot water or biological copper sprays.',
      'Destroy crop residue post-harvest.',
      'Maintain balanced soil potassium levels to boost plant immunity.'
    ],
    chemicalTreatment: [
      'Spray Streptomycin Sulfate mixed with Tetracycline Hydrochloride (Agrimycin).',
      'Apply Copper Oxychloride preventative sprays.'
    ],
    severity: 'high'
  }
};

const CropDoctor = () => {
  const [selectedCrop, setSelectedCrop] = useState<'tomato' | 'wheat' | 'cotton'>('tomato');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [history, setHistory] = useState<Array<{ crop: string; disease: string; date: string; confidence: number }>>([
    { crop: 'Cotton', disease: 'Bacterial Blight', date: '2026-06-05', confidence: 91 },
    { crop: 'Tomato', disease: 'Healthy Leaf', date: '2026-05-28', confidence: 97 }
  ]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const startDiagnosis = () => {
    if (!previewUrl) return;
    setIsScanning(true);
    setScanStep(1);
    
    // Simulate multi-stage AI classification
    setTimeout(() => {
      setScanStep(2);
      setTimeout(() => {
        setScanStep(3);
        setTimeout(() => {
          setScanStep(4);
          setTimeout(() => {
            const diagResult = MOCK_DIAGNOSES[selectedCrop];
            setResult(diagResult);
            setIsScanning(false);
            setScanStep(0);
            
            // Add to history
            setHistory(prev => [
              {
                crop: selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1),
                disease: diagResult.disease.split(' (')[0],
                date: new Date().toISOString().split('T')[0],
                confidence: diagResult.confidence
              },
              ...prev
            ]);
            toast.success("AI diagnostic analysis complete!");
          }, 1200);
        }, 1000);
      }, 1000);
    }, 800);
  };

  const resetAll = () => {
    setImageFile(null);
    setPreviewUrl(null);
    setResult(null);
    setIsScanning(false);
    setScanStep(0);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Info Panel */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/20">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <Leaf className="text-[#68dba9] h-7 w-7 animate-pulse" />
            AI Crop Doctor Command
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Submit close-up leaf photographs to execute neural computer vision diagnostics.
          </p>
        </div>

        {/* Crop Selector Tab Buttons */}
        <div className="flex gap-2 bg-surface-container-low p-1.5 rounded-xl border border-outline-variant/15 self-start md:self-auto">
          {(['tomato', 'wheat', 'cotton'] as const).map((crop) => (
            <button
              key={crop}
              onClick={() => {
                setSelectedCrop(crop);
                setResult(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold font-outfit capitalize transition-all duration-300 ${
                selectedCrop === crop 
                  ? 'bg-[#68dba9] text-[#003825] shadow-md scale-105' 
                  : 'text-on-surface-variant hover:text-white'
              }`}
            >
              {crop}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6 items-start">
        {/* Diagnostic workspace */}
        <div className="md:col-span-8 space-y-6">
          <div className="glass-card rounded-3xl overflow-hidden border border-outline-variant/20">
            {/* Header sub */}
            <div className="p-6 border-b border-outline-variant/15 bg-surface-container-low/20">
              <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#68dba9]" />
                Image Diagnostics Laboratory
              </h3>
            </div>

            <div className="p-6">
              {!previewUrl ? (
                <div 
                  className="border-2 border-dashed border-outline-variant/30 hover:border-[#68dba9] rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 bg-surface-container-low/20 hover:bg-[#68dba9]/5 min-h-[300px]"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('leaf-upload-input')?.click()}
                >
                  <input
                    id="leaf-upload-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <div className="p-4 bg-surface-container-high/50 rounded-2xl border border-outline-variant/20 text-[#68dba9] mb-4 transition-transform hover:scale-110">
                    <Upload className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-base font-bold text-white mb-1">Drag and drop leaf image</h3>
                  <p className="text-on-surface-variant text-xs text-center max-w-sm mb-4 leading-normal">
                    Ensure the infected region is centered and well-lit. Supports PNG, JPG (Max 5MB).
                  </p>
                  <Button type="button" className="bg-[#68dba9] hover:opacity-90 text-[#003825] font-outfit font-bold rounded-xl gap-2 text-xs h-10 px-4">
                    <Camera className="h-4 w-4" />
                    Browse Photos
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative rounded-2xl overflow-hidden max-h-[380px] bg-black/80 flex items-center justify-center border border-outline-variant/30">
                    <img 
                      src={previewUrl} 
                      alt="Crop leaf preview" 
                      className="max-h-[380px] w-auto object-contain"
                    />
                    
                    {/* Scanning Animation Overlays */}
                    {isScanning && (
                      <div className="absolute inset-0 bg-[#0b0e17]/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-4">
                        {/* Laser line moving down */}
                        <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-[#68dba9] to-transparent top-0 animate-[bounce_2.5s_infinite_linear] shadow-[0_0_10px_#68dba9]"></div>
                        
                        <div className="glass-card text-white px-6 py-5 rounded-2xl border border-[#68dba9]/30 shadow-2xl flex flex-col items-center gap-3 max-w-xs text-center relative overflow-hidden">
                          <div className="absolute inset-0 ai-shimmer opacity-10"></div>
                          <RefreshCw className="h-8 w-8 text-[#68dba9] animate-spin" />
                          <span className="font-outfit font-bold text-xs mt-2 tracking-wide text-[#68dba9]">
                            {scanStep === 1 && "Uploading to Secure Node..."}
                            {scanStep === 2 && "Analyzing Chlorophyll Damage..."}
                            {scanStep === 3 && "Matching Outbreak Vectors..."}
                            {scanStep === 4 && "Compiling Expert Remedies..."}
                          </span>
                          <span className="text-[10px] text-on-surface-variant">AI Neural Net Inferences Running...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {!isScanning && !result && (
                    <div className="flex gap-3 justify-end">
                      <Button variant="outline" onClick={resetAll} className="rounded-xl text-xs">
                        Clear Image
                      </Button>
                      <Button className="bg-[#68dba9] hover:opacity-90 text-[#003825] font-outfit font-bold rounded-xl gap-2 text-xs" onClick={startDiagnosis}>
                        <Sparkles className="h-4 w-4" />
                        Run Diagnostic Scan
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Diagnostic Result Output */}
          {result && (
            <div className="glass-card rounded-3xl overflow-hidden border border-[#68dba9]/30 animate-fadeIn">
              <div className="p-6 border-b border-outline-variant/15 bg-surface-container-low/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                      {result.severity} outbreak
                    </span>
                    <span className="text-[10px] text-on-surface-variant">Accuracy Score: {result.confidence}%</span>
                  </div>
                  <h2 className="font-outfit text-xl font-extrabold text-white mt-1.5">{result.disease}</h2>
                  <p className="text-[11px] italic text-on-surface-variant mt-0.5">Scientific Name: {result.scientificName}</p>
                </div>
                <button 
                  onClick={resetAll}
                  className="px-4 py-2 bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto transition-colors"
                >
                  <RefreshCw className="h-3 w-3" /> Scan Another Leaf
                </button>
              </div>

              <div className="p-6 space-y-6 font-inter text-xs">
                {/* Description */}
                <div>
                  <h4 className="font-outfit text-sm font-bold text-white flex items-center gap-1.5 mb-2">
                    <Info className="h-4 w-4 text-[#68dba9]" />
                    Disease Overview
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">{result.description}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 border-t border-b border-outline-variant/15 py-6">
                  {/* Symptoms */}
                  <div>
                    <h4 className="font-outfit text-sm font-bold text-white flex items-center gap-1.5 mb-3">
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                      Identified Symptoms
                    </h4>
                    <ul className="space-y-2.5">
                      {result.symptoms.map((symptom, idx) => (
                        <li key={idx} className="text-on-surface-variant flex gap-2 leading-relaxed">
                          <span className="text-amber-400 font-bold">•</span>
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Organic Treatment */}
                  <div className="border-t md:border-t-0 md:border-l border-outline-variant/15 pt-6 md:pt-0 md:pl-6">
                    <h4 className="font-outfit text-sm font-bold text-[#68dba9] flex items-center gap-1.5 mb-3">
                      <Droplet className="h-4 w-4 text-[#68dba9]" />
                      Organic/Bio Treatments
                    </h4>
                    <ul className="space-y-2.5">
                      {result.organicTreatment.map((treatment, idx) => (
                        <li key={idx} className="text-on-surface-variant flex gap-2 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-[#68dba9] shrink-0 mt-0.5" />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Chemical Treatment */}
                  <div className="border-t md:border-t-0 md:border-l border-outline-variant/15 pt-6 md:pt-0 md:pl-6">
                    <h4 className="font-outfit text-sm font-bold text-red-400 flex items-center gap-1.5 mb-3">
                      <ShieldCheck className="h-4 w-4 text-red-400" />
                      Chemical Sprays
                    </h4>
                    <ul className="space-y-2.5">
                      {result.chemicalTreatment.map((treatment, idx) => (
                        <li key={idx} className="text-on-surface-variant flex gap-2 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#68dba9]/5 border border-[#68dba9]/10 text-on-surface-variant flex gap-3 items-start leading-relaxed">
                  <Info className="h-4.5 w-4.5 text-[#68dba9] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#68dba9]">Proactive Telemetry Alert:</strong> High humidity conditions accelerate spore development. Avoid nitrogen-rich fertilizers immediately as it increases tender foliage susceptibility.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Diagnostics History */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-6">
            <div className="flex items-center gap-2 mb-6 border-b border-outline-variant/15 pb-4">
              <History className="h-4 w-4 text-on-surface-variant" />
              <h3 className="font-outfit text-base font-bold text-white">Diagnostic Logs</h3>
            </div>

            <div className="space-y-4 font-inter text-xs">
              {history.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-3.5 border border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60 rounded-2xl transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#68dba9] bg-[#68dba9]/10 border border-[#68dba9]/20 px-2 py-0.5 rounded capitalize">
                      {item.crop}
                    </span>
                    <span className="text-[10px] text-on-surface-variant">{item.date}</span>
                  </div>
                  <p className="font-bold text-white mt-2">{item.disease}</p>
                  <p className="text-[10px] text-on-surface-variant mt-1.5 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-[#68dba9]" />
                    Confidence: {item.confidence}%
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Expert card */}
          <div className="glass-card rounded-3xl border border-[#68dba9]/20 p-6 bg-gradient-to-br from-[#25a475]/10 to-[#0b0e17]/80 relative overflow-hidden group">
            <div className="absolute inset-0 ai-shimmer opacity-[0.03]"></div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5 transform group-hover:scale-110 transition-transform duration-500">
              <Leaf className="h-40 w-40 text-white" />
            </div>
            
            <h3 className="font-outfit text-base font-bold text-white mb-2">Need Agronomist Help?</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
              Connect with a certified agronomy expert to double-check diagnosis findings via a live video consultation room.
            </p>
            <button 
              onClick={() => toast.info("Booking Live Expert Room...")}
              className="w-full h-11 bg-white hover:bg-white/90 text-[#003825] font-outfit font-bold rounded-xl flex items-center justify-center gap-2 text-xs transition-colors"
            >
              Consult Expert (₹150) <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropDoctor;
