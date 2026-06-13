'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff,
  User, 
  Sparkles, 
  Volume2, 
  Languages,
  ChevronRight,
  RefreshCw,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const SAMPLE_RESPONSES: Record<string, string> = {
  rotation: "Crop rotation is crucial for soil health. After harvesting tomatoes, consider planting legumes (like beans or peas) which fix nitrogen in the soil. Alternatively, plant root vegetables like carrots. Avoid planting eggplants or potatoes immediately, as they belong to the same nightshade family and share similar pests.",
  urea: "For wheat crops, the general recommendation is 120 kg of Nitrogen per hectare. Split this dosage: apply 1/3 as a basal dose during sowing, 1/3 at the first crown root initiation watering (approx 21 days), and the final 1/3 at the late jointing stage (approx 45 days). Adjust slightly based on your local soil test results.",
  organic: "To prepare organic neem pesticide: Mix 30ml of cold-pressed neem oil with 1 liter of warm water. Add 5ml of mild liquid organic soap to act as an emulsifier. Spray on leaf tops and undersides in the late afternoon to prevent sunlight from breaking down the active compound (Azadirachtin).",
  subsidy: "Under the PM-KISAN scheme, eligible farmers receive ₹6,000 per year in three equal installments of ₹2,000 directly into their bank accounts. Additionally, check the Sub-Mission on Agricultural Mechanization (SMAM) which offers 40% to 50% subsidies on tractors, power tillers, and sowing drills."
};

const FarmingAssistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: 'Hello! I am your AI Farming Assistant. How can I help you today? You can type or send a voice message in your language.',
      timestamp: '17:15'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('english');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToEnd = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToEnd();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    
    // Trigger assistant typing
    setIsTyping(true);
    
    setTimeout(() => {
      let responseText = "That's an interesting question! I am querying the agricultural knowledge base. For crop diagnostics, fertilizer calculations, or scheme eligibilities, make sure to check the respective panels in your sidebar. Let me know if you want detailed steps.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('rotation') || lowerText.includes('tomato')) {
        responseText = SAMPLE_RESPONSES.rotation;
      } else if (lowerText.includes('urea') || lowerText.includes('fertilizer') || lowerText.includes('wheat')) {
        responseText = SAMPLE_RESPONSES.urea;
      } else if (lowerText.includes('neem') || lowerText.includes('organic') || lowerText.includes('pest')) {
        responseText = SAMPLE_RESPONSES.organic;
      } else if (lowerText.includes('scheme') || lowerText.includes('subsidy') || lowerText.includes('pm')) {
        responseText = SAMPLE_RESPONSES.subsidy;
      }

      setIsTyping(false);
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    }, 1500);
  };

  const startVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        let transcribedText = "How to prepare organic neem oil pesticide spray?";
        if (language === 'hindi') {
          transcribedText = "नीम का आर्गेनिक कीटनाशक कैसे बनाएं?";
        }
        handleSend(transcribedText);
      }, 1500);
    } else {
      setIsRecording(true);
    }
  };

  const preSets = [
    { label: "Tomato Crop Rotation Advice", text: "Suggest tomato crop rotation" },
    { label: "Urea Dosage for Wheat", text: "Dosage for Urea in wheat" },
    { label: "Organic Pesticide recipe", text: "How to prepare organic neem spray" },
    { label: "PM-KISAN Scheme Subsidy", text: "Explain PM-KISAN subsidy details" }
  ];

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col gap-4 animate-fadeIn pb-4">
      {/* Header Info Panel */}
      <div className="glass-card p-4 rounded-2xl flex items-center justify-between border border-outline-variant/20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#68dba9]/10 border border-[#68dba9]/20 text-[#68dba9] rounded-xl">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-outfit font-bold text-white flex items-center gap-2 text-sm md:text-base">
              AgriLink AI Assistant
              <span className="inline-block h-2 w-2 rounded-full bg-[#68dba9] animate-ping"></span>
            </h1>
            <p className="text-[10px] text-on-surface-variant font-inter">Instant expert agronomy suggestions</p>
          </div>
        </div>
        
        {/* Language selector */}
        <div className="flex items-center gap-2 border border-outline-variant/20 px-3 py-1.5 rounded-xl bg-surface-container-low/40">
          <Languages className="h-3.5 w-3.5 text-on-surface-variant" />
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-[10px] font-bold font-inter bg-transparent border-none text-white focus:outline-none cursor-pointer"
          >
            <option value="english" className="bg-[#10131c]">English (US)</option>
            <option value="hindi" className="bg-[#10131c]">हिन्दी (Hindi)</option>
            <option value="telugu" className="bg-[#10131c]">తెలుగు (Telugu)</option>
            <option value="tamil" className="bg-[#10131c]">தமிழ் (Tamil)</option>
            <option value="marathi" className="bg-[#10131c]">मराठी (Marathi)</option>
            <option value="punjabi" className="bg-[#10131c]">ਪੰਜਾਬੀ (Punjabi)</option>
          </select>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden min-h-0">
        {/* Chat Feed Board */}
        <div className="flex-1 flex flex-col glass-card border border-outline-variant/20 rounded-3xl overflow-hidden bg-surface-container-lowest/20">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-inter text-xs">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`h-8 w-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold border ${
                  msg.sender === 'user' 
                    ? 'bg-[#68dba9] border-[#68dba9]/30 text-[#003825]' 
                    : 'bg-surface-container-high border-outline-variant/20 text-[#68dba9]'
                }`}>
                  {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                {/* Message Balloon */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] rounded-tr-none font-medium' 
                      : 'bg-surface-container-low/50 border border-outline-variant/20 text-white rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <p className={`text-[9px] text-on-surface-variant ${msg.sender === 'user' ? 'text-right' : ''}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}

            {/* Assistant typing indicator */}
            {isTyping && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="h-8 w-8 rounded-xl shrink-0 flex items-center justify-center bg-surface-container-high border border-outline-variant/20 text-[#68dba9]">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-surface-container-low/50 border border-outline-variant/20 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 bg-[#68dba9] rounded-full animate-bounce"></div>
                  <div className="h-1.5 w-1.5 bg-[#68dba9] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="h-1.5 w-1.5 bg-[#68dba9] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Pre-set Quick Helpers pills for mobile/tablet */}
          <div className="flex lg:hidden gap-2 overflow-x-auto scrollbar-none px-4 py-2 bg-surface-container-low/30 border-t border-outline-variant/15 shrink-0">
            {preSets.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(preset.text)}
                className="text-[10px] font-bold px-3 py-1.5 rounded-full border border-outline-variant/30 hover:border-[#68dba9] hover:bg-[#68dba9]/10 text-on-surface-variant hover:text-white transition-all shrink-0 bg-surface-container shadow-sm"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Bottom Chat Inputs */}
          <div className="p-4 border-t border-outline-variant/20 bg-surface-container-low/20">
            {isRecording ? (
              <div className="flex items-center justify-between bg-red-950/20 border border-red-500/20 p-3 rounded-2xl animate-pulse">
                <div className="flex items-center gap-3 font-inter text-xs">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                  <span className="font-semibold text-red-400 capitalize">Recording voice in {language}...</span>
                </div>
                
                {/* Simulated Audio Soundwave bars */}
                <div className="flex items-center gap-0.5 h-6">
                  <span className="w-1 bg-red-500 rounded-full h-3 animate-[bounce_0.8s_infinite]"></span>
                  <span className="w-1 bg-red-500 rounded-full h-5 animate-[bounce_1.2s_infinite]"></span>
                  <span className="w-1 bg-red-500 rounded-full h-2 animate-[bounce_0.6s_infinite]"></span>
                  <span className="w-1 bg-red-500 rounded-full h-4 animate-[bounce_1s_infinite]"></span>
                </div>

                <Button 
                  size="sm" 
                  variant="destructive" 
                  className="rounded-xl px-4 font-outfit font-bold text-xs bg-red-500 hover:bg-red-600 text-white border-none h-9"
                  onClick={startVoiceInput}
                >
                  <MicOff className="h-4.5 w-4.5 mr-1.5" /> Stop & Translate
                </Button>
              </div>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <button 
                  type="button" 
                  onClick={startVoiceInput}
                  className="rounded-xl border border-outline-variant/30 h-11 w-11 flex items-center justify-center hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 text-on-surface-variant transition-colors shrink-0 bg-surface-container-low/40"
                >
                  <Mic className="h-5 w-5" />
                </button>
                <input 
                  type="text"
                  placeholder={`Ask anything about crops or farming (in ${language})...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] rounded-xl px-4 h-11 text-xs focus:outline-none transition-colors text-white placeholder:text-on-surface-variant/40"
                />
                <button 
                  type="submit" 
                  className="bg-[#68dba9] hover:opacity-90 text-[#003825] rounded-xl h-11 w-11 flex items-center justify-center shrink-0 shadow-md font-bold transition-all hover:scale-105"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
 
        {/* Sidebar Pre-sets Panel */}
        <div className="hidden lg:flex lg:flex-col lg:w-72 gap-4 shrink-0">
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-5">
            <h3 className="text-xs font-bold text-white flex items-center gap-2 mb-4 border-b border-outline-variant/15 pb-2">
              <Sparkles className="h-4 w-4 text-[#68dba9]" />
              Quick Helpers
            </h3>
            <div className="space-y-2 font-inter text-xs">
              {preSets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(preset.text)}
                  className="w-full text-left text-xs p-3 rounded-xl border border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60 text-on-surface-variant hover:text-white transition-all duration-300 flex items-center justify-between group"
                >
                  <span>{preset.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-on-surface-variant/60 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>
 
          <div className="glass-card rounded-3xl border border-[#68dba9]/20 p-5 bg-[#68dba9]/5">
            <h4 className="text-xs font-bold text-[#68dba9] flex items-center gap-1.5 mb-2 font-outfit">
              <Volume2 className="h-4.5 w-4.5" /> Voice Translation Mode
            </h4>
            <p className="text-[10px] leading-relaxed text-on-surface-variant font-inter">
              Speak naturally in your local dialect. AgriLink uses advanced AI models to translate speech inputs into agronomy solutions instantly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmingAssistant;
