'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Map, 
  Trash2, 
  Sparkles, 
  MapPin, 
  HelpCircle,
  Plus,
  Scale,
  Save,
  CheckCircle
} from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface LocationPreset {
  name: string;
  url: string;
  scaleAcresPerPixelSq: number; // Conversion scale for area
}

const PRESETS: LocationPreset[] = [
  {
    name: "Indore Wheat Cultivation (Sector A)",
    url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    scaleAcresPerPixelSq: 0.00015
  },
  {
    name: "Nashik Vineyard (North Valley)",
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    scaleAcresPerPixelSq: 0.00012
  },
  {
    name: "Guntur Cotton fields",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    scaleAcresPerPixelSq: 0.00018
  }
];

const FieldCalculator = () => {
  const [selectedPreset, setSelectedPreset] = useState<LocationPreset>(PRESETS[0]);
  const [points, setPoints] = useState<Point[]>([]);
  const [perimeter, setPerimeter] = useState<number>(0);
  const [area, setArea] = useState<number>(0);
  const [fieldName, setFieldName] = useState<string>('My Wheat Field');
  const [savedFields, setSavedFields] = useState<Array<{ name: string; preset: string; area: number; perimeter: number }>>([
    { name: "Sugar Cane Patch B", preset: "Indore Wheat Cultivation", area: 3.42, perimeter: 480 }
  ]);

  const mapContainerRef = useRef<HTMLDivElement>(null);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapContainerRef.current) return;
    
    const rect = mapContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Limit points to 15 to avoid clutter
    if (points.length < 15) {
      setPoints(prev => [...prev, { x, y }]);
    }
  };

  const clearPoints = () => {
    setPoints([]);
    setArea(0);
    setPerimeter(0);
  };

  const removeLastPoint = () => {
    if (points.length > 0) {
      setPoints(prev => prev.slice(0, -1));
    }
  };

  // Shoelace formula & perimeter distance math
  useEffect(() => {
    if (points.length < 3) {
      setArea(0);
      setPerimeter(0);
      return;
    }

    // Shoelace formula for area
    let numPoints = points.length;
    let areaSum = 0;
    let perimeterSum = 0;

    for (let i = 0; i < numPoints; i++) {
      let j = (i + 1) % numPoints;
      areaSum += points[i].x * points[j].y;
      areaSum -= points[j].x * points[i].y;

      // Distance for perimeter
      const dx = points[j].x - points[i].x;
      const dy = points[j].y - points[i].y;
      perimeterSum += Math.sqrt(dx * dx + dy * dy);
    }

    const calculatedAreaPixels = Math.abs(areaSum) / 2;
    const calculatedAreaAcres = calculatedAreaPixels * selectedPreset.scaleAcresPerPixelSq;

    // Assume 1 pixel = 1.2 meters for perimeter scale
    const calculatedPerimeterMeters = Math.round(perimeterSum * 1.4);

    setArea(Number(calculatedAreaAcres.toFixed(2)));
    setPerimeter(calculatedPerimeterMeters);
  }, [points, selectedPreset]);

  const saveField = () => {
    if (area <= 0) return;
    setSavedFields(prev => [
      {
        name: fieldName,
        preset: selectedPreset.name.split(' (')[0],
        area,
        perimeter
      },
      ...prev
    ]);
    setFieldName('My New Field');
    clearPoints();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Map className="h-7 w-7 text-green-600 animate-pulse" />
            Field Area & Boundary Calculator
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Draw field boundaries on satellite images to calculate crop sowing acreage and perimeter instantly.
          </p>
        </div>
        <div className="flex gap-2 shrink-0 overflow-x-auto">
          {PRESETS.map((preset, idx) => (
            <Button
              key={idx}
              variant={selectedPreset.name === preset.name ? 'default' : 'outline'}
              size="sm"
              className={`capitalize transition-all duration-300 ${
                selectedPreset.name === preset.name 
                  ? 'bg-green-600 text-white hover:bg-green-700 shadow-md' 
                  : 'hover:bg-green-50 hover:text-green-700'
              }`}
              onClick={() => {
                setSelectedPreset(preset);
                clearPoints();
              }}
            >
              Preset {idx + 1}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Interactive Drawing Workspace */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-5 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                <MapPin className="h-4.5 w-4.5 text-green-600" />
                {selectedPreset.name}
              </CardTitle>
              <div className="flex gap-1.5">
                <Button variant="outline" size="sm" onClick={removeLastPoint} disabled={points.length === 0}>
                  Undo Point
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={clearPoints} disabled={points.length === 0}>
                  Clear All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 relative">
              {/* Satellite Map canvas container */}
              <div 
                ref={mapContainerRef}
                onClick={handleMapClick}
                className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden cursor-crosshair group"
              >
                {/* Background Satellite Image */}
                <img 
                  src={selectedPreset.url} 
                  alt="Satellite map background" 
                  className="absolute inset-0 w-full h-full object-cover select-none opacity-85"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-black/10"></div>

                {/* SVG Drawing Layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                  {/* Draw polygon shaded path */}
                  {points.length >= 3 && (
                    <polygon
                      points={points.map(p => `${p.x},${p.y}`).join(' ')}
                      fill="rgba(16, 185, 129, 0.25)"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      className="animate-[pulse_2s_infinite]"
                    />
                  )}

                  {/* Draw connected lines during building */}
                  {points.length > 1 && points.length < 3 && (
                    <polyline
                      points={points.map(p => `${p.x},${p.y}`).join(' ')}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                    />
                  )}

                  {/* Vertices as circles */}
                  {points.map((p, idx) => (
                    <g key={idx}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="6"
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <text
                        x={p.x + 10}
                        y={p.y - 10}
                        fill="#ffffff"
                        fontSize="9"
                        fontWeight="bold"
                        className="bg-black/55 px-1 drop-shadow"
                      >
                        {idx + 1}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Corner instructions */}
                <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-[2px] text-white text-[10px] px-2.5 py-1 rounded flex items-center gap-1.5">
                  <HelpCircle className="h-3 w-3 text-green-400" />
                  <span>Click around your field boundary to place markers. Minimum 3 points required.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Calculator Info Output */}
          {points.length >= 3 && (
            <Card className="border border-green-100 shadow-md rounded-2xl bg-white p-6 animate-[fadeIn_0.4s_ease-out]">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-green-50/50 border border-green-100 rounded-2xl">
                  <Scale className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Calculated Area</span>
                  <span className="text-2xl font-bold text-green-800">{area} Acres</span>
                  <p className="text-[10px] text-gray-500 mt-1">({(area * 0.404).toFixed(2)} Hectares)</p>
                </div>

                <div className="text-center p-4 bg-green-50/50 border border-green-100 rounded-2xl">
                  <Map className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Field Perimeter</span>
                  <span className="text-2xl font-bold text-green-800">{perimeter} Meters</span>
                  <p className="text-[10px] text-gray-500 mt-1">({(perimeter * 3.28).toFixed(0)} Feet)</p>
                </div>

                <div className="p-4 flex flex-col justify-center gap-3">
                  <input
                    type="text"
                    placeholder="Enter Field Name..."
                    value={fieldName}
                    onChange={(e) => setFieldName(e.target.value)}
                    className="border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500"
                  />
                  <Button className="bg-green-600 hover:bg-green-700 text-white gap-1.5 text-xs font-bold py-2 w-full" onClick={saveField}>
                    <Save className="h-4 w-4" /> Save Land Boundary
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Right column: Saved Fields Land Records */}
        <div className="space-y-6">
          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white flex flex-col h-[400px]">
            <CardHeader className="border-b border-gray-100 p-5 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Land Area Records
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
              {savedFields.map((field, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 border border-gray-55/35 border-gray-50 hover:border-green-100 hover:bg-green-50/5 rounded-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">{field.name}</h4>
                      <p className="text-[9px] text-gray-400 mt-0.5">{field.preset}</p>
                    </div>
                    <button 
                      onClick={() => setSavedFields(prev => prev.filter((_, i) => i !== idx))}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-4 mt-3 border-t border-gray-50 pt-2.5 text-[10px]">
                    <div>
                      <span className="text-gray-400">Area:</span> <strong className="text-green-800">{field.area} Acres</strong>
                    </div>
                    <div>
                      <span className="text-gray-400">Perimeter:</span> <strong className="text-green-800">{field.perimeter}m</strong>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-green-50/50 p-5 leading-relaxed text-xs">
            <h4 className="font-bold text-green-800 flex items-center gap-1.5 mb-2">
              <Sparkles className="h-4 w-4" /> Seed / Yield Calculator
            </h4>
            <p className="text-gray-600">
              Saving boundaries maps farm areas directly to your seed requirements. <strong>1 Acre of wheat</strong> typically needs 40kg of high-grade seed. 
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FieldCalculator;
