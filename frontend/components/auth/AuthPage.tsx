"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sprout,
  Shield,
  MapPin,
  RefreshCw,
  Mail,
  Lock,
  User as UserIcon,
  Briefcase,
  Locate,
  ArrowRight,
  ArrowLeft,
  Check,
  Building,
  Activity,
  X
} from "lucide-react";
import { toast } from "sonner";

interface AuthPageProps {
  isModal?: boolean;
  onClose?: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ isModal = false, onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"farmer" | "dealer">("farmer");
  const [location, setLocation] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [activeTab, setActiveTab] = useState<"login" | "signup">("signup");

  // Signup Wizard Step: 1 = Credentials, 2 = Role & Details
  const [signupStep, setSignupStep] = useState(1);

  const { login, signup } = useAuth();

  const fetchExactLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    toast.info("Accessing browser GPS coordinates...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
          .then((res) => {
            if (!res.ok) throw new Error("Network status invalid");
            return res.json();
          })
          .then((data) => {
            const addr = data.address || {};
            const district = addr.state_district || addr.county || addr.city || "";
            const state = addr.state || "";
            const country = addr.country || "";
            const formatted = [district, state, country].filter(Boolean).join(", ");

            if (formatted) {
              setLocation(formatted);
              toast.success(`Location identified: ${formatted}`);
            } else {
              setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
              toast.success("GPS Coordinates mapped successfully");
            }
          })
          .catch((err) => {
            console.error("Geocoding failed", err);
            setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            toast.success("GPS Coordinates mapped successfully");
          })
          .finally(() => {
            setIsLocating(false);
          });
      },
      (error) => {
        setIsLocating(false);
        console.warn("Location capture error", error);
        toast.error("Failed to capture GPS. Please enter your location manually.");
      },
      { timeout: 8000 }
    );
  };

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password");
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(email.trim(), password);

      if (success) {
        toast.success("Welcome back to AgriLink!");
        setEmail("");
        setPassword("");
        if (onClose) onClose();
      } else {
        toast.error(
          "Invalid credentials. Please verify your credentials."
        );
      }
    } catch (error) {
      toast.error("Connection failed. Check if your API server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const validateStep1 = () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!email.trim()) {
      toast.error("Please enter your email");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

  const handleSignupSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!email.trim() || !password.trim() || !name.trim()) {
      toast.error("Please complete all credentials first");
      return;
    }

    if (role === "dealer" && !businessId.trim()) {
      toast.error("Business ID is required for dealers");
      return;
    }

    setIsLoading(true);
    try {
      const success = await signup(
        email.trim(),
        password,
        name.trim(),
        role,
        location.trim() || undefined,
        businessId.trim() || undefined
      );

      if (success) {
        toast.success("Account created successfully!");
        setEmail("");
        setPassword("");
        setName("");
        setLocation("");
        setBusinessId("");
        setRole("farmer");
        setSignupStep(1);
        if (onClose) onClose();
      } else {
        toast.error("Sign up failed. This email may already be registered.");
      }
    } catch (error) {
      toast.error("Network error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const content = (
    <>
      {/* Header Logo */}
      <header className="mb-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#68dba9] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(104,219,169,0.3)]">
            <Sprout className="h-7 w-7 text-[#003825]" />
          </div>
          <h1 className="font-outfit text-3xl font-bold tracking-tight bg-gradient-to-r from-[#68dba9] to-[#7dffa2] bg-clip-text text-transparent">
            AgriLink
          </h1>
        </div>
        <p className="text-xs text-on-surface-variant font-medium tracking-wider uppercase mt-2">
          The Agricultural Operating System (AgriOS)
        </p>
      </header>

      {/* Main Grid Wrapper */}
      <div className="w-full grid lg:grid-cols-12 gap-8 items-stretch">

        {/* Side Presentation Panel (Desktop Only) */}
        <div className="lg:col-span-6 hidden lg:flex flex-col justify-between p-8 glass-card rounded-3xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h2 className="font-outfit text-3xl font-extrabold text-on-surface dark:text-white leading-tight">
              Digitizing the Farm-to-Market Ecosystem
            </h2>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Manage soil properties, run leaf disease diagnostics, trace mandi prices, rent local machinery, and trade harvests on a single professional platform.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl backdrop-blur-sm hover:border-[#68dba9]/30 transition-all duration-300">
                <Activity className="h-6 w-6 text-[#68dba9] mb-2" />
                <h3 className="font-bold text-xs text-on-surface dark:text-white">AI Diagnostics</h3>
                <p className="text-[10px] text-on-surface-variant mt-1">Scan crop leaves for fungal & bacterial control.</p>
              </div>
              <div className="p-4 bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl backdrop-blur-sm hover:border-[#68dba9]/30 transition-all duration-300">
                <Building className="h-6 w-6 text-[#7dffa2] mb-2" />
                <h3 className="font-bold text-xs text-on-surface dark:text-white">Mandi Sourcing</h3>
                <p className="text-[10px] text-on-surface-variant mt-1">Direct contracts between farmers and bulk buyers.</p>
              </div>
            </div>
          </div>

          {/* Feature Showcase Banner */}
          <div className="mt-8 rounded-2xl overflow-hidden border border-outline-variant/20 relative group h-40">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e17] via-transparent to-transparent z-10"></div>
            <div className="absolute bottom-4 left-4 z-20">
              <p className="text-xs font-semibold text-[#68dba9]">Aero Green & Obsidian</p>
              <p className="text-[10px] text-on-surface-variant">The premium dashboard framework for modern agronomy.</p>
            </div>
            <div className="w-full h-full bg-cover bg-center bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfweilITPjkcQ8gRYcz06k41lVXUzk4WgQbsE11hNYfh11L3e1JPqSvmlWZ60NgcJNEvY6bDDJvsH83P9CuMpMAAxLVdy1rTmGfW0-ry77X9WbEV9CXbhglR5VwfJnzq2kGy52U-KrngxrEky_rDEKZ8-eiTfVXxsAkeMAj6oKTEl9SKMOdjEKIn5Fvq1FHYxZxq3XjtYXsDb3RxTmtryc1ak7JqBye9w5zvyX2PfHiTHCDvwrtzT9Fh5yi8gMZ2nxb77jN2Rx0RdY')] opacity-40 group-hover:scale-105 transition-transform duration-700"></div>
          </div>
        </div>

        {/* Form Card */}
        <div className="lg:col-span-6 w-full flex flex-col justify-center">
          <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl relative">

            {/* Tab Selector */}
            <div className="flex bg-surface-container-low p-1 rounded-xl mb-6 border border-outline-variant/10">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("signup");
                  setSignupStep(1);
                }}
                className={`flex-1 py-2.5 rounded-lg text-xs font-semibold font-inter transition-all duration-300 ${activeTab === "signup"
                    ? "bg-[#68dba9] text-[#003825] shadow-md"
                    : "text-on-surface-variant hover:text-on-surface"
                  }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-2.5 rounded-lg text-xs font-semibold font-inter transition-all duration-300 ${activeTab === "login"
                    ? "bg-[#68dba9] text-[#003825] shadow-md"
                    : "text-on-surface-variant hover:text-on-surface"
                  }`}
              >
                Access Portal
              </button>
            </div>

            {/* Tab: Log In */}
            {activeTab === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      disabled={isLoading}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 mt-6 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] hover:opacity-90 font-outfit font-bold rounded-xl shadow-lg hover:shadow-[#68dba9]/20 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-[#003825]" /> Authing Securely...
                    </>
                  ) : (
                    <>
                      Launch Command Center <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Tab: Sign Up (Wizard Step 1: Credentials) */}
            {activeTab === "signup" && signupStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Farmer or Buyer Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <UserIcon className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Work Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (validateStep1()) {
                      setSignupStep(2);
                    }
                  }}
                  className="w-full h-12 mt-6 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] font-outfit font-bold rounded-xl shadow-lg hover:shadow-[#68dba9]/20 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  Select Role & Details <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Tab: Sign Up (Wizard Step 2: Role & Farm/Business Details) */}
            {activeTab === "signup" && signupStep === 2 && (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => setSignupStep(1)}
                  className="text-xs text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 focus:outline-none mb-2"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to credentials
                </button>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-on-surface-variant block ml-1">Choose Operational Role</label>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Farmer Card */}
                    <div
                      onClick={() => setRole("farmer")}
                      className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col relative overflow-hidden ${role === "farmer"
                          ? "border-[#68dba9] bg-[#68dba9]/10 text-on-surface dark:text-white"
                          : "border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:border-[#68dba9]/30"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Sprout className={`h-5 w-5 ${role === "farmer" ? "text-[#68dba9]" : "text-on-surface-variant"}`} />
                        {role === "farmer" && <div className="w-2 h-2 rounded-full bg-[#68dba9]"></div>}
                      </div>
                      <h4 className="text-xs font-bold font-outfit">Farmer</h4>
                      <p className="text-[10px] text-on-surface-variant mt-1 leading-normal">
                        Grow crops, soil telemetry, AI advisors.
                      </p>
                    </div>

                    {/* Dealer Card */}
                    <div
                      onClick={() => setRole("dealer")}
                      className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col relative overflow-hidden ${role === "dealer"
                          ? "border-[#68dba9] bg-[#68dba9]/10 text-on-surface dark:text-white"
                          : "border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:border-[#68dba9]/30"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Briefcase className={`h-5 w-5 ${role === "dealer" ? "text-[#68dba9]" : "text-on-surface-variant"}`} />
                        {role === "dealer" && <div className="w-2 h-2 rounded-full bg-[#68dba9]"></div>}
                      </div>
                      <h4 className="text-xs font-bold font-outfit">Dealer / Buyer</h4>
                      <p className="text-[10px] text-on-surface-variant mt-1 leading-normal">
                        Sourcing contracts, live price indices.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dealer Business ID Field */}
                {role === "dealer" && (
                  <div className="space-y-2 animate-fadeIn">
                    <label className="text-xs font-semibold text-on-surface-variant block ml-1">Business Registration ID</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. REG-98218-IND"
                        value={businessId}
                        onChange={(e) => setBusinessId(e.target.value)}
                        required
                        className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                      />
                      <Briefcase className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                    </div>
                  </div>
                )}

                {/* Location Field */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-xs font-semibold text-on-surface-variant">Location Zone</label>
                    <button
                      type="button"
                      onClick={fetchExactLocation}
                      disabled={isLocating}
                      className="text-[10px] text-[#68dba9] hover:underline flex items-center gap-1 focus:outline-none"
                    >
                      {isLocating ? (
                        <>
                          <RefreshCw className="h-3 w-3 animate-spin text-[#68dba9]" /> Geolocating...
                        </>
                      ) : (
                        <>
                          <Locate className="h-3 w-3 text-[#68dba9]" /> GPS Auto-detect
                        </>
                      )}
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Indore, Madhya Pradesh"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] focus:ring-1 focus:ring-[#68dba9] rounded-xl pl-10 pr-4 py-3.5 outline-none transition-all text-xs text-on-surface dark:text-white placeholder:text-on-surface-variant/40"
                    />
                    <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-on-surface-variant/60" />
                  </div>
                </div>

                {/* Terms / Privacy info box */}
                <div className="p-3 bg-surface-container-low border border-[#68dba9]/10 rounded-xl flex gap-3 items-start mt-2">
                  <Shield className="h-4 w-4 text-[#68dba9] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-on-surface-variant leading-relaxed">
                    Your identity and location coordinates are protected. We use this data only to configure localized agronomic telemetry.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 mt-6 bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] hover:opacity-90 font-outfit font-bold rounded-xl shadow-lg hover:shadow-[#68dba9]/20 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-[#003825]" /> Provisioning Account...
                    </>
                  ) : (
                    <>
                      Complete Profile & Launch <Check className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

      {/* Footer info */}
      <footer className="mt-12 flex gap-6 text-[10px] text-on-surface-variant/60 font-inter">
        <a href="#" className="hover:text-[#68dba9] transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-[#68dba9] transition-colors">Terms of Service</a>
        <span>© 2026 AgriLink OS</span>
      </footer>
    </>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 overflow-y-auto">
        <div className="relative w-full max-w-[480px] lg:max-w-[1000px] bg-background text-on-surface rounded-3xl border border-outline-variant/20 shadow-2xl p-6 md:p-10 overflow-y-auto max-h-[95vh] scrollbar-none flex flex-col items-center">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface p-2 rounded-full hover:bg-surface-container-high transition-colors z-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Atmospheric Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#68dba9]/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#05e777]/10 blur-[150px] rounded-full"></div>
      </div>

      <main className="relative z-10 w-full max-w-[480px] lg:max-w-[1000px] flex flex-col items-center justify-center">
        {content}
      </main>
    </div>
  );
};

export default AuthPage;
