"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Sprout, Shield, Users, TrendingUp, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AuthPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"farmer" | "dealer">("farmer");
  const [location, setLocation] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password");
      return;
    }

    setIsLoading(true);
    try {
      const result = await login(email.trim(), password);

      if (result.success) {
        toast.success("Login successful!");
        // Reset form
        setEmail("");
        setPassword("");
      } else {
        toast.error(
          result.error ||
            "Invalid credentials. Please check your email and password."
        );
      }
    } catch (error) {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!email.trim() || !password.trim() || !name.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    try {
      const result = await signup(
        email.trim(),
        password,
        name.trim(),
        role,
        location.trim() || undefined,
        businessId.trim() || undefined
      );

      if (result.success) {
        toast.success("Account created successfully!");
        // Reset form
        setEmail("");
        setPassword("");
        setName("");
        setLocation("");
        setBusinessId("");
        setRole("farmer");
      } else {
        toast.error(
          result.error ||
            "Failed to create account. Email might already exist or server error occurred."
        );
      }
    } catch (error) {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-amber-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sprout className="h-12 w-12 text-green-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">AgriLink</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connecting farmers and dealers directly for transparent pricing and
            secure transactions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Features Section */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <Users className="h-8 w-8 text-green-600 mb-3" />
                <h3 className="font-semibold mb-2">Direct Connect</h3>
                <p className="text-sm text-gray-600">
                  Connect directly with verified farmers and dealers
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <TrendingUp className="h-8 w-8 text-blue-600 mb-3" />
                <h3 className="font-semibold mb-2">Fair Pricing</h3>
                <p className="text-sm text-gray-600">
                  Transparent market rates with no hidden fees
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <Shield className="h-8 w-8 text-amber-600 mb-3" />
                <h3 className="font-semibold mb-2">Secure Payments</h3>
                <p className="text-sm text-gray-600">
                  Escrow-protected transactions for safe trading
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <MapPin className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="font-semibold mb-2">Local Network</h3>
                <p className="text-sm text-gray-600">
                  Find traders in your area with location-based search
                </p>
              </div>
            </div>
          </div>

          {/* Auth Form */}
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle>Welcome to AgriLink</CardTitle>
              <CardDescription>
                Join the agricultural marketplace
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-4 mt-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Password</label>
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        disabled={isLoading}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="space-y-4 mt-4">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name *</label>
                      <Input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        minLength={2}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email *</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Password *</label>
                      <Input
                        type="password"
                        placeholder="Minimum 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">I am a *</label>
                      <select
                        value={role}
                        onChange={(e) =>
                          setRole(e.target.value as "farmer" | "dealer")
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={isLoading}
                        required
                      >
                        <option value="farmer">Farmer</option>
                        <option value="dealer">Dealer</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Location</label>
                      <Input
                        type="text"
                        placeholder="e.g., Punjab, India"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>

                    {role === "dealer" && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Business ID
                        </label>
                        <Input
                          type="text"
                          placeholder="Your business registration number"
                          value={businessId}
                          onChange={(e) => setBusinessId(e.target.value)}
                          disabled={isLoading}
                        />
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {isLoading ? "Creating account..." : "Create Account"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
