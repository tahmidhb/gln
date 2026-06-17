'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  AlertCircle, 
  Sparkles, 
  ShoppingBag, 
  LogOut, 
  ChevronRight, 
  Calendar, 
  Edit3, 
  CheckCircle, 
  Loader2,
  LockKeyhole
} from 'lucide-react';
import { createClient } from '@/lib/supabase-client';
import { products } from '@/lib/products-data';

// Helper to check if Supabase is actually configured
const isSupabaseConfigured = () => {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL !== undefined &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== '' &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== undefined &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== ''
  );
};

function AccountPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState('Inside Dhaka');

  // User Profile data
  const [userProfile, setUserProfile] = useState<any>(null);
  const [orderHistory, setOrderHistory] = useState<any[]>([]);
  const [skinAnalyses, setSkinAnalyses] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  // Connection mode indicator
  const [isDemoMode, setIsDemoMode] = useState(true);

  const supabase = isSupabaseConfigured() ? createClient() : null;

  // Load user session on mount + handle auth callback error params
  useEffect(() => {
    // Check for error from auth callback
    const errorParam = searchParams.get('error');
    if (errorParam === 'auth-callback-failed') {
      setMessage({ type: 'error', text: 'Email verification failed or link has expired. Please sign in again.' });
    } else if (errorParam === 'verification-failed') {
      setMessage({ type: 'error', text: 'Account verification failed. Your link may have expired — please sign up again.' });
    }

    const initAuth = async () => {
      if (supabase) {
        setIsDemoMode(false);
        const { data: { session } } = await supabase.auth.getSession();
        if (session && session.user) {
          setIsLoggedIn(true);
          await loadSupabaseUserProfile(session.user.id, session.user.email || '');
        }
      } else {
        // Fallback to local storage (Demo Mode)
        setIsDemoMode(true);
        const savedProfile = localStorage.getItem('gln_user_profile');
        if (savedProfile) {
          const profile = JSON.parse(savedProfile);
          setIsLoggedIn(true);
          setUserProfile(profile);
          loadLocalUserData(profile.phone, profile.email);
        }
      }
    };
    initAuth();
  }, [supabase, searchParams]);

  // Load data for guest / logged-in user in local storage
  const loadLocalUserData = (userPhone: string, userEmail: string) => {
    // 1. Load orders matching phone
    const savedOrders = localStorage.getItem('gln_order_history');
    if (savedOrders) {
      const allOrders = JSON.parse(savedOrders);
      // Filter orders by phone number
      const userOrders = allOrders.filter((o: any) => o.phone === userPhone);
      setOrderHistory(userOrders);
    } else {
      // Mock some orders for initial premium experience if none exist
      const mockOrders = [
        {
          id: 'ORD-8924',
          date: 'May 12, 2026',
          total: 2440,
          status: 'Delivered',
          items: [
            { name: 'Salicylic Acid Daily Gentle Cleanser', qty: 1, price: 1290 },
            { Niacinamide: '10% + Zinc 1%', qty: 1, price: 1150 }
          ]
        }
      ];
      setOrderHistory(mockOrders);
    }

    // 2. Load skin analyzer reports from dynamic-data or local history matching phone
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.skinAnalyses) {
          const userScans = data.skinAnalyses.filter(
            (s: any) => s.phone === userPhone || s.name.toLowerCase() === fullName.toLowerCase()
          );
          setSkinAnalyses(userScans);
        }
      })
      .catch((err) => console.error('Failed to load skin analyzer history:', err));
  };

  // Load profile from Supabase
  const loadSupabaseUserProfile = async (userId: string, userEmail: string) => {
    if (!supabase) return;
    try {
      // Get profile
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !profile) {
        // Create profile if it doesn't exist
        const newProfile = {
          id: userId,
          email: userEmail,
          full_name: fullName || userEmail.split('@')[0],
          phone: phone || '',
          address: address || '',
          area: area || 'Inside Dhaka'
        };
        await supabase.from('user_profiles').insert(newProfile);
        setUserProfile(newProfile);
        loadLocalUserData(newProfile.phone, newProfile.email);
      } else {
        setUserProfile(profile);
        loadLocalUserData(profile.phone, profile.email);
      }
    } catch (err) {
      console.error('Failed to sync profile with Supabase:', err);
    }
  };

  // Handle Authentication submit
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (isDemoMode) {
      // Handle Local Storage Mock Registration/Login
      setTimeout(() => {
        if (authTab === 'signup') {
          const mockProfile = {
            email,
            full_name: fullName,
            phone,
            address,
            area,
            created_at: new Date().toISOString()
          };
          localStorage.setItem('gln_user_profile', JSON.stringify(mockProfile));
          setUserProfile(mockProfile);
          setIsLoggedIn(true);
          loadLocalUserData(phone, email);
          setMessage({ type: 'success', text: 'Account created successfully (Demo Mode)!' });
        } else {
          // Mock Sign In: Check if user profile matches email
          const savedProfile = localStorage.getItem('gln_user_profile');
          if (savedProfile) {
            const profile = JSON.parse(savedProfile);
            if (profile.email.toLowerCase() === email.toLowerCase()) {
              setUserProfile(profile);
              setIsLoggedIn(true);
              loadLocalUserData(profile.phone, profile.email);
              setMessage({ type: 'success', text: 'Logged in successfully (Demo Mode)!' });
            } else {
              // Create mock profile if they sign in with a new email to make it seamless
              const newMockProfile = {
                email,
                full_name: email.split('@')[0],
                phone: '01712345678',
                address: 'Gulshan, Dhaka',
                area: 'Inside Dhaka',
                created_at: new Date().toISOString()
              };
              localStorage.setItem('gln_user_profile', JSON.stringify(newMockProfile));
              setUserProfile(newMockProfile);
              setIsLoggedIn(true);
              loadLocalUserData(newMockProfile.phone, newMockProfile.email);
              setMessage({ type: 'success', text: 'Logged in successfully (Demo Mode)!' });
            }
          } else {
            // Seed a profile
            const seedProfile = {
              email,
              full_name: email.split('@')[0],
              phone: '01712345678',
              address: 'Gulshan, Dhaka',
              area: 'Inside Dhaka',
              created_at: new Date().toISOString()
            };
            localStorage.setItem('gln_user_profile', JSON.stringify(seedProfile));
            setUserProfile(seedProfile);
            setIsLoggedIn(true);
            loadLocalUserData(seedProfile.phone, seedProfile.email);
            setMessage({ type: 'success', text: 'Logged in successfully (Demo Mode)!' });
          }
        }
        setLoading(false);
      }, 800);
    } else {
      // Handle Supabase Authentication
      if (!supabase) return;
      try {
        if (authTab === 'signup') {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
                phone,
                address,
                area
              }
            }
          });
          if (error) throw error;
          
          if (data.user) {
            setMessage({ type: 'success', text: 'Registration successful! Verification email sent (if enabled).' });
            setIsLoggedIn(true);
            await loadSupabaseUserProfile(data.user.id, email);
          }
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
          });
          if (error) throw error;
          
          if (data.user) {
            setIsLoggedIn(true);
            await loadSupabaseUserProfile(data.user.id, email);
            setMessage({ type: 'success', text: 'Logged in successfully!' });
          }
        }
      } catch (error: any) {
        console.error(error);
        setMessage({ type: 'error', text: error.message || 'Authentication failed. Please try again.' });
      } finally {
        setLoading(false);
      }
    }
  };

  // Update Profile Info
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const updatedFields = {
      full_name: fullName || userProfile.full_name,
      phone: phone || userProfile.phone,
      address: address || userProfile.address,
      area: area || userProfile.area
    };

    if (isDemoMode) {
      setTimeout(() => {
        const merged = { ...userProfile, ...updatedFields };
        localStorage.setItem('gln_user_profile', JSON.stringify(merged));
        setUserProfile(merged);
        setIsEditing(false);
        setLoading(false);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      }, 500);
    } else {
      if (!supabase || !userProfile) return;
      try {
        const { error } = await supabase
          .from('user_profiles')
          .update(updatedFields)
          .eq('id', userProfile.id);

        if (error) throw error;

        setUserProfile({ ...userProfile, ...updatedFields });
        setIsEditing(false);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      } catch (error: any) {
        console.error(error);
        setMessage({ type: 'error', text: error.message || 'Failed to update profile.' });
      } finally {
        setLoading(false);
      }
    }
  };

  // Log out
  const handleLogout = async () => {
    setLoading(true);
    if (isDemoMode) {
      setTimeout(() => {
        setIsLoggedIn(false);
        setUserProfile(null);
        setLoading(false);
      }, 500);
    } else {
      if (supabase) {
        await supabase.auth.signOut();
        setIsLoggedIn(false);
        setUserProfile(null);
        setLoading(false);
      }
    }
  };

  // Toggle edit state & preload form fields
  const startEditing = () => {
    setFullName(userProfile?.full_name || '');
    setPhone(userProfile?.phone || '');
    setAddress(userProfile?.address || '');
    setArea(userProfile?.area || 'Inside Dhaka');
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1a3628] font-sans pt-8 sm:pt-12 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Breadcrumb / Title */}
        <div className="mb-10 text-center md:text-left">
          <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#7a9c8e] mb-2">
            My Ritual Console
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#1a3628]">
            {isLoggedIn ? `Welcome, ${userProfile?.full_name || 'Gorgeous'}` : 'Profile & Identity'}
          </h1>
          {isDemoMode && (
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#c9a97a]/10 border border-[#c9a97a]/25 text-[#c9a97a] text-[10px] font-bold tracking-widest uppercase rounded-sm">
              <LockKeyhole className="w-3.5 h-3.5" />
              Demo Mode Active (Local Storage Fallback)
            </div>
          )}
        </div>

        {message && (
          <div className={`mb-8 p-4 rounded-sm border flex items-center gap-3 max-w-2xl mx-auto md:mx-0 ${
            message.type === 'success' 
              ? 'bg-[#7a9c8e]/10 border-[#7a9c8e]/30 text-[#1a3628]' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-[#7a9c8e]" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600" />
            )}
            <span className="text-xs font-light">{message.text}</span>
          </div>
        )}

        {/* ── SECTION 1: AUTHENTICATION (Not Logged In) ────────────────────── */}
        {!isLoggedIn ? (
          <div className="max-w-sm sm:max-w-md mx-auto bg-white border border-[#e8ddd0] shadow-lg rounded-sm overflow-hidden p-5 sm:p-6 md:p-10 relative">
            
            {/* Tab Selectors */}
            <div className="flex border-b border-[#e8ddd0] mb-8">
              <button
                onClick={() => setAuthTab('signin')}
                className={`flex-1 pb-4 text-xs font-bold tracking-widest uppercase text-center border-b-2 transition-all ${
                  authTab === 'signin' 
                    ? 'border-[#c9a97a] text-[#1a3628]' 
                    : 'border-transparent text-[#8a8a8a] hover:text-[#1a3628]'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setAuthTab('signup')}
                className={`flex-1 pb-4 text-xs font-bold tracking-widest uppercase text-center border-b-2 transition-all ${
                  authTab === 'signup' 
                    ? 'border-[#c9a97a] text-[#1a3628]' 
                    : 'border-transparent text-[#8a8a8a] hover:text-[#1a3628]'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-5">
              {authTab === 'signup' && (
                <>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8a8a8a]" />
                      <input
                        required
                        type="text"
                        placeholder="Nusrat Jahan"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm pl-11 pr-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8a8a8a]" />
                      <input
                        required
                        type="tel"
                        placeholder="017XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm pl-11 pr-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Delivery Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8a8a8a]" />
                      <input
                        required
                        type="text"
                        placeholder="House, Road, Area, City"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm pl-11 pr-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                      Delivery Area
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full border border-[#e8ddd0] rounded-sm px-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none cursor-pointer focus:border-[#7a9c8e] transition-colors"
                    >
                      <option>Inside Dhaka</option>
                      <option>Outside Dhaka</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8a8a8a]" />
                  <input
                    required
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#e8ddd0] rounded-sm pl-11 pr-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a3628] block mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#8a8a8a]" />
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-[#e8ddd0] rounded-sm pl-11 pr-4 py-3 text-sm font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] focus:ring-1 focus:ring-[#7a9c8e] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a3628] text-[#faf7f2] text-xs font-bold tracking-[0.2em] uppercase py-4 rounded-sm hover:bg-[#2c5545] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  authTab === 'signin' ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>
          </div>
        ) : (
          
          // ── SECTION 2: USER CONSOLE DASHBOARD (Logged In) ──────────────────
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
            
            {/* Left Column: Personal Profile card */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-[#e8ddd0] p-6 sm:p-8 rounded-sm shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="font-serif text-xl font-light text-[#1a3628]">Identity Card</h2>
                  {!isEditing && (
                    <button
                      onClick={startEditing}
                      className="text-xs font-bold tracking-wider text-[#c9a97a] hover:text-[#1a3628] transition-colors flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="text-[9px] font-bold tracking-wider uppercase text-[#8a8a8a] block mb-1">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="text-[9px] font-bold tracking-wider uppercase text-[#8a8a8a] block mb-1">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] font-bold tracking-wider uppercase text-[#8a8a8a] block mb-1">
                        Delivery Address
                      </label>
                      <input
                        required
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none focus:border-[#7a9c8e] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] font-bold tracking-wider uppercase text-[#8a8a8a] block mb-1">
                        Delivery Area
                      </label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full border border-[#e8ddd0] rounded-sm px-3 py-2 text-xs font-light text-[#1a3628] bg-white outline-none cursor-pointer focus:border-[#7a9c8e] transition-colors"
                      >
                        <option>Inside Dhaka</option>
                        <option>Outside Dhaka</option>
                      </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-[#1a3628] text-[#faf7f2] text-[10px] font-bold tracking-widest uppercase py-2.5 rounded-sm hover:bg-[#2c5545] transition-all"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="flex-1 border border-[#e8ddd0] text-[#1a3628] text-[10px] font-bold tracking-widest uppercase py-2.5 rounded-sm hover:bg-black/5 transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#f2ede6] rounded-full flex items-center justify-center text-[#1a3628]">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1a3628]">{userProfile?.full_name}</div>
                        <div className="text-[10px] text-[#8a8a8a] font-light">{userProfile?.email}</div>
                      </div>
                    </div>

                    <div className="border-t border-[#f2ede6]/85 pt-4 space-y-3">
                      <div className="flex items-start gap-3 text-xs font-light">
                        <Phone className="w-4 h-4 text-[#c9a97a] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-[10px] text-[#8a8a8a] font-medium uppercase tracking-wider">Phone</div>
                          <div className="text-[#1a3628]">{userProfile?.phone || 'Not provided'}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 text-xs font-light">
                        <MapPin className="w-4 h-4 text-[#c9a97a] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-[10px] text-[#8a8a8a] font-medium uppercase tracking-wider">Default Address</div>
                          <div className="text-[#1a3628]">{userProfile?.address || 'Not provided'}</div>
                          <div className="text-[10px] text-[#7a9c8e] font-semibold mt-0.5">{userProfile?.area}</div>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={handleLogout}
                      className="w-full border border-[#f2ede6] hover:border-red-200 hover:text-red-700 hover:bg-red-50 text-xs font-bold tracking-widest uppercase py-3.5 rounded-sm transition-all flex items-center justify-center gap-2 mt-6 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (2/3 wide): Orders and Diagnostics Logs */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Order History */}
              <div className="bg-white border border-[#e8ddd0] p-6 sm:p-8 rounded-sm shadow-md">
                <div className="flex items-center gap-2.5 mb-6">
                  <ShoppingBag className="w-5 h-5 text-[#c9a97a]" />
                  <h2 className="font-serif text-2xl font-light text-[#1a3628]">Order History</h2>
                </div>

                {orderHistory.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-[#e8ddd0] rounded-sm">
                    <ShoppingBag className="w-10 h-10 text-[#f2ede6] mx-auto mb-3" />
                    <p className="text-xs text-[#8a8a8a] font-light">No order records found for this account.</p>
                    <Link
                      href="/#catalogue"
                      className="text-[10px] font-bold tracking-widest uppercase text-[#c9a97a] hover:text-[#1a3628] mt-3 inline-block transition-colors"
                    >
                      Explore Catalogue
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orderHistory.map((order: any, idx: number) => (
                      <div 
                        key={idx} 
                        className="border border-[#e8ddd0]/85 hover:border-[#c9a97a]/35 rounded-sm p-4 transition-all"
                      >
                        <div className="flex flex-wrap justify-between items-center gap-2 mb-3 border-b border-[#f2ede6]/50 pb-2.5">
                          <div className="flex items-center gap-3">
                            <span className="font-serif text-sm font-bold text-[#1a3628]">{order.id}</span>
                            <span className="text-[10px] text-[#8a8a8a] flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> {order.date}
                            </span>
                          </div>
                          <span className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-sm ${
                            order.status === 'Delivered' 
                              ? 'bg-green-50 text-green-700 border border-green-200' 
                              : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                          }`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="space-y-2 mb-3">
                          {order.items?.map((item: any, itemIdx: number) => (
                            <div key={itemIdx} className="flex justify-between text-xs font-light text-[#5a5a5a]">
                              <span>{item.name} × {item.qty}</span>
                              <span className="font-medium text-[#1a3628]">৳{item.price.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-[#f2ede6]/50 text-xs">
                          <span className="font-bold uppercase tracking-wider text-[10px] text-[#1a3628]">Total Bill</span>
                          <span className="font-serif text-sm font-bold text-[#c9a97a]">৳{order.total.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Skin Analyzer Diagnostic History */}
              <div className="bg-white border border-[#e8ddd0] p-6 sm:p-8 rounded-sm shadow-md">
                <div className="flex items-center gap-2.5 mb-6">
                  <Sparkles className="w-5 h-5 text-[#c9a97a]" />
                  <h2 className="font-serif text-2xl font-light text-[#1a3628]">AI Skin Diagnostics History</h2>
                </div>

                {skinAnalyses.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-[#e8ddd0] rounded-sm">
                    <Sparkles className="w-10 h-10 text-[#f2ede6] mx-auto mb-3" />
                    <p className="text-xs text-[#8a8a8a] font-light">No skin scan reports logged yet.</p>
                    <Link
                      href="/#quiz"
                      className="text-[10px] font-bold tracking-widest uppercase text-[#c9a97a] hover:text-[#1a3628] mt-3 inline-block transition-colors"
                    >
                      Start Skin Quiz & Scanner
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skinAnalyses.map((scan: any) => (
                      <div 
                        key={scan.id} 
                        className="border border-[#e8ddd0] hover:border-[#c9a97a]/35 rounded-sm p-4 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-[#7a9c8e]">{scan.result.skinType} Type</span>
                            <span className="text-[9px] text-[#8a8a8a]">{scan.date}</span>
                          </div>

                          <div className="space-y-1.5 mb-4">
                            <div className="flex justify-between text-[11px] font-light">
                              <span className="text-[#8a8a8a]">Hydration:</span>
                              <span className="font-bold text-[#1a3628]">{scan.result.hydration}%</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-light">
                              <span className="text-[#8a8a8a]">Sebum:</span>
                              <span className="font-bold text-[#1a3628]">{scan.result.sebum}%</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-light">
                              <span className="text-[#8a8a8a]">Redness:</span>
                              <span className="font-bold text-[#1a3628]">{scan.result.redness}%</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-light border-t border-[#f2ede6] pt-1.5 mt-1.5">
                              <span className="text-[#8a8a8a]">Diagnosis:</span>
                              <span className="font-bold text-[#c9a97a]">{scan.result.concern}</span>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-[#f2ede6] pt-3">
                          <div className="text-[9px] font-bold tracking-wider uppercase text-[#8a8a8a] mb-2">Recommended Routine</div>
                          <div className="space-y-1.5">
                            {scan.result.recommendedIds?.map((prodId: string) => {
                              const prod = products.find(p => p.id === prodId);
                              if (!prod) return null;
                              return (
                                <Link
                                  key={prodId}
                                  href={`/products/${prod.slug}`}
                                  className="flex items-center justify-between text-[10px] font-light text-[#5a5a5a] hover:text-[#c9a97a] group transition-colors"
                                >
                                  <span className="truncate max-w-[150px]">{prod.name}</span>
                                  <ChevronRight className="w-3 h-3 text-[#f2ede6] group-hover:text-[#c9a97a] transition-all shrink-0" />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#faf7f2] flex items-center justify-center"><div className="text-[#7a9c8e] text-sm font-light tracking-wider">Loading...</div></div>}>
      <AccountPageInner />
    </Suspense>
  );
}
