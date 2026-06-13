'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Star, 
  Video, 
  Calendar, 
  MapPin, 
  CheckCircle,
  BookOpen,
  ChevronRight,
  Info,
  Clock,
  MessageSquare
} from 'lucide-react';

interface Agronomist {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  reviewsCount: number;
  fee: number;
  experienceYears: number;
  avatar: string;
  bio: string;
}

const MOCK_AGRONOMISTS: Agronomist[] = [
  {
    id: 'expert-1',
    name: 'Dr. Ramesh Kumar',
    specialization: 'Crop Pathology & Disease Diagnostics',
    rating: 4.9,
    reviewsCount: 142,
    fee: 200,
    experienceYears: 15,
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Former consultant at the Indian Agricultural Research Institute (IARI). Specialized in plant rusts, fungal infestations, and organic pest mitigation.'
  },
  {
    id: 'expert-2',
    name: 'Sarah D\'souza',
    specialization: 'Soil Chemistry & Nutrient Management',
    rating: 4.8,
    reviewsCount: 96,
    fee: 150,
    experienceYears: 9,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Masters in Agronomy. Expert in N-P-K deficiency analysis, organic compost setups, and drip-irrigation layout designs.'
  },
  {
    id: 'expert-3',
    name: 'Anwar Khan',
    specialization: 'Organic Farming & Natural Ecosystems',
    rating: 4.7,
    reviewsCount: 118,
    fee: 100,
    experienceYears: 12,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Pioneer of Permaculture cycles in central India. Helps farmers transition from chemical fertilizers to organic bio-composting.'
  }
];

interface Appointment {
  expertName: string;
  specialization: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'active';
}

const ExpertConsultation = () => {
  const [selectedExpert, setSelectedExpert] = useState<Agronomist | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-06-10');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [issueDesc, setIssueDesc] = useState('');
  
  const [appointments, setAppointments] = useState<Appointment[]>([
    { 
      expertName: "Sarah D'souza", 
      specialization: "Soil Chemistry", 
      date: "2026-06-12", 
      time: "11:30 AM", 
      status: 'upcoming' 
    }
  ]);

  const handleBook = () => {
    if (!selectedExpert) return;

    const newApp: Appointment = {
      expertName: selectedExpert.name,
      specialization: selectedExpert.specialization.split(' & ')[0],
      date: bookingDate,
      time: bookingTime,
      status: 'upcoming'
    };

    setAppointments(prev => [newApp, ...prev]);
    setSelectedExpert(null);
    setIssueDesc('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-7 w-7 text-green-600 animate-pulse" />
            Agronomist Expert Consultation
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Book private video and voice calls with verified agriculture experts, crop pathologists, and soil chemists.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column: Expert Directory List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            {MOCK_AGRONOMISTS.map((expert) => (
              <Card 
                key={expert.id}
                className="border border-gray-100 shadow-sm rounded-2xl bg-white overflow-hidden p-5 flex flex-col md:flex-row gap-5 hover:border-green-200 transition-all duration-300"
              >
                {/* Photo & Rating block */}
                <div className="flex flex-row md:flex-col items-center gap-4 shrink-0 md:w-32">
                  <img 
                    src={expert.avatar} 
                    alt={expert.name} 
                    className="h-20 w-20 rounded-full object-cover border border-gray-100 shadow-sm"
                  />
                  <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-1 text-amber-500">
                      <Star className="h-4 w-4 fill-amber-500" />
                      <span className="text-xs font-bold text-gray-900">{expert.rating}</span>
                    </div>
                    <span className="text-[10px] text-gray-400">({expert.reviewsCount} reviews)</span>
                  </div>
                </div>

                {/* Info details */}
                <div className="flex-1 space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="font-bold text-base text-gray-900 flex items-center gap-1.5">
                        {expert.name}
                        <span className="h-2 w-2 rounded-full bg-green-500" title="Online now"></span>
                      </h2>
                      <p className="text-xs font-semibold text-green-700 mt-0.5">{expert.specialization}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-gray-900 block">₹{expert.fee} / session</span>
                      <span className="text-[10px] text-gray-400 block">15 min video session</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-medium">{expert.bio}</p>
                  
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 pt-2 border-t border-gray-50">
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Exp: {expert.experienceYears} Years</span>
                    <span className="flex items-center gap-1"><CheckCircle className="h-3.5 w-3.5 text-green-600" /> Verified Agronomist</span>
                  </div>
                </div>

                {/* Booking Trigger */}
                <div className="flex items-center justify-end md:justify-center shrink-0 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-5">
                  <Button 
                    className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md w-full md:w-auto"
                    onClick={() => setSelectedExpert(expert)}
                  >
                    Book Call
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Right column: Active Consultation Bookings Queue */}
        <div className="space-y-6">
          <Card className="border border-gray-100 shadow-sm rounded-2xl bg-white flex flex-col h-[400px]">
            <CardHeader className="border-b border-gray-100 p-5">
              <CardTitle className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                <Video className="h-4.5 w-4.5 text-green-600" />
                Active Call Queue
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
              {appointments.map((app, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 border border-gray-55/35 border-gray-50 hover:border-green-100 hover:bg-green-50/5 rounded-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-gray-800">{app.expertName}</h4>
                      <p className="text-[10px] text-green-700 font-semibold mt-0.5">{app.specialization}</p>
                    </div>
                    <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold capitalize">
                      {app.status}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4 border-t border-gray-50 pt-3">
                    <div className="text-[10px] text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{app.date} | {app.time}</span>
                    </div>
                    
                    <Button 
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white font-bold text-[10px] h-7 px-3.5 rounded-lg gap-1"
                      onClick={() => alert(`Starting video consult with ${app.expertName}...`)}
                    >
                      <Video className="h-3 w-3" /> Join Room
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Selection Modal Overlay */}
      {selectedExpert && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]">
          <Card className="w-full max-w-md bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-100 p-6 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold text-gray-800 flex items-center gap-2">
                <Video className="h-5 w-5 text-green-600" />
                Schedule Consultation Call
              </CardTitle>
              <button 
                onClick={() => setSelectedExpert(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-sm font-bold"
              >
                ✕
              </button>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <img src={selectedExpert.avatar} alt={selectedExpert.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900">{selectedExpert.name}</h4>
                  <p className="text-[10px] text-green-700 font-semibold">{selectedExpert.specialization}</p>
                </div>
              </div>

              {/* Date Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Select Date</label>
                <input 
                  type="date" 
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Time Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Select Time Slot</label>
                <select 
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500"
                >
                  <option value="09:00 AM">09:00 AM - 09:15 AM</option>
                  <option value="10:00 AM">10:00 AM - 10:15 AM</option>
                  <option value="11:30 AM">11:30 AM - 11:45 AM</option>
                  <option value="02:30 PM">02:30 PM - 02:45 PM</option>
                  <option value="04:00 PM">04:00 PM - 04:15 PM</option>
                </select>
              </div>

              {/* Problem Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">Describe Your Crop Issue (Optional)</label>
                <textarea
                  placeholder="E.g., Yellow rust spots visible on base of wheat leaves..."
                  value={issueDesc}
                  onChange={(e) => setIssueDesc(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500 h-20 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100 justify-end">
                <Button variant="outline" onClick={() => setSelectedExpert(null)}>
                  Cancel
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white font-bold" onClick={handleBook}>
                  Confirm & Pay (₹{selectedExpert.fee})
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ExpertConsultation;
