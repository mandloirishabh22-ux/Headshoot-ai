import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  BadgeCheck, 
  Zap, 
  DollarSign, 
  Users, 
  CheckCircle, 
  Star,
  Users2,
  Award,
  Lock
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import BeforeAfter from "./components/BeforeAfter";
import FaqSection from "./components/FaqSection";
import DashboardView from "./components/DashboardView";
import AuthView from "./components/AuthView";
import AdminView from "./components/AdminView";
import ContactView from "./components/ContactView";
import { PrivacyPolicy, TermsOfService } from "./components/PolicyViews";

import { auth, db } from "./lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function App() {
  const [currentView, setView] = useState<string>("home");
  const [user, setUser] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Sync auth state
  useEffect(() => {
    // Check local storage fallback first
    const localUser = localStorage.getItem("user");
    if (localUser) {
      setUser(JSON.parse(localUser));
      setLoadingUser(false);
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const u = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || "Studio Creator"
        };
        setUser(u);
        localStorage.setItem("user", JSON.stringify(u));
      } else {
        if (!localUser) {
          setUser(null);
        }
      }
      setLoadingUser(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Firebase signout fail fallback: ", e);
    }
    setUser(null);
    localStorage.removeItem("user");
    setView("home");
  };

  const handleAuthSuccess = (authenticatedUser: any) => {
    setUser(authenticatedUser);
  };

  // Helper smooth scrolling navigation trigger back to top of document is safe
  const navigateToView = (view: string) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      
      {/* Dynamic Sticky Header */}
      <Header currentView={currentView} setView={navigateToView} user={user} onLogout={handleLogout} />

      {/* Main Container */}
      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {/* ==========================================
                VIEW: HOME / LANDING PAGE
                ========================================== */}
            {currentView === "home" && (
              <div className="space-y-24 pb-20">
                
                {/* 1. HERO SECTION */}
                <section id="hero-section" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 text-center space-y-8">
                  
                  {/* trust badges info */}
                  <div className="mx-auto flex max-w-fit items-center gap-1 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full animate-pulse">
                    <StarsRating stars={5} className="text-blue-600" />
                    <span className="text-xs font-bold text-blue-700 uppercase tracking-widest pl-1">Ranked #1 portrait generator</span>
                  </div>

                  <div className="space-y-4 max-w-3xl mx-auto">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl leading-none">
                      Pristine professional headshots, <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">instantly.</span>
                    </h1>
                    <p className="mx-auto max-w-xl text-base text-gray-500 sm:text-lg leading-relaxed">
                      Upload one smartphone selfie, pay once, and our server-side multimodal facial AI will auto-crop, balance, and generate 5 magnificent corporate-grade portraits.
                    </p>
                  </div>

                  {/* CTA row list */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      id="btn-hero-cta"
                      onClick={() => navigateToView(user ? "dashboard" : "login")}
                      className="flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 px-8 py-4.5 text-base font-extrabold text-white shadow-xl shadow-blue-100 transition active:scale-95 cursor-pointer w-full sm:w-auto text-center justify-center"
                    >
                      Generate My Professional Headshot
                      <ArrowRight className="h-5 w-5" />
                    </button>
                    <button
                      id="btn-hero-pricing"
                      onClick={() => navigateToView("pricing")}
                      className="rounded-2xl border border-gray-150 hover:border-gray-200 bg-white hover:bg-gray-50/50 px-8 py-4.5 text-base font-bold text-gray-700 shadow-sm transition active:scale-95 cursor-pointer w-full sm:w-auto text-center"
                    >
                      View Pricing ($4.99)
                    </button>
                  </div>

                  {/* Secure checkout badges inline */}
                  <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="h-4.5 w-4.5 text-blue-500 shrink-0" /> Stripe Encrypted</span>
                    <span className="flex items-center gap-1.5"><BadgeCheck className="h-4.5 w-4.5 text-blue-500 shrink-0" /> US Biometrics Clear</span>
                    <span className="flex items-center gap-1.5"><Zap className="h-4.5 w-4.5 text-blue-500 shrink-0" /> Immediate GPU renders</span>
                  </div>

                </section>

                {/* 2. BEFORE/AFTER INTERACTIVE COMPARE SLIDER */}
                <section id="demo-before-after-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                  <div className="text-center">
                    <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">Interactive comparison</h2>
                    <h3 className="mt-2 text-2xl font-extrabold text-gray-900 tracking-tight sm:text-3xl">Pristine Polish, Natural Details</h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500 font-normal">Our generator cleans backgrounds while protecting 100% of your likeness.</p>
                  </div>
                  <BeforeAfter />
                </section>

                {/* 3. TESTIMONIAL DEMO PORTRAITS SHOWCASE */}
                <section id="demo-carousel-section" className="bg-gray-50/60 py-20 border-y border-gray-100">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-xl mx-auto space-y-2">
                      <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">Our Global Studio Catalog</h2>
                      <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Professional Headshots Built Daily</h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm p-3 block shrink-0">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80" className="aspect-[4/5] w-full object-cover rounded-xl" alt="Corporate Male Profile" />
                        <h4 className="mt-3 text-xs font-bold text-gray-800">Corporate Executive</h4>
                        <p className="text-[10px] text-gray-400 font-medium">Slate texture lighting</p>
                      </div>
                      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm p-3 block shrink-0">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80" className="aspect-[4/5] w-full object-cover rounded-xl" alt="Corporate Female Profile" />
                        <h4 className="mt-3 text-xs font-bold text-gray-800">LinkedIn Director</h4>
                        <p className="text-[10px] text-gray-400 font-medium">Modern studio blurred background</p>
                      </div>
                      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm p-3 block shrink-0">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80" className="aspect-[4/5] w-full object-cover rounded-xl" alt="Passport Male Profile" />
                        <h4 className="mt-3 text-xs font-bold text-gray-800">Biometric Passport photo</h4>
                        <p className="text-[10px] text-gray-400 font-medium">Neutral white backdrop</p>
                      </div>
                      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm p-3 block shrink-0">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80" className="aspect-[4/5] w-full object-cover rounded-xl" alt="Startup Female Profile" />
                        <h4 className="mt-3 text-xs font-bold text-gray-800">Startup Founder</h4>
                        <p className="text-[10px] text-gray-400 font-medium">Warm creative office light</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 4. HOW IT WORKS */}
                <section id="how-it-works" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                  <div className="text-center max-w-md mx-auto space-y-2">
                    <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">Simplified user flow</h2>
                    <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Generate in 3 Simple Steps</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* step 1 */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 relative shadow-sm">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-black text-lg mb-5">1</div>
                      <h4 className="font-bold text-gray-900 text-base leading-snug">Upload Your Selfie</h4>
                      <p className="mt-2 text-sm text-gray-500 leading-relaxed font-normal">Securely upload a simple phone portrait. Our analyzer verifies focus and contrast in 2 seconds.</p>
                    </div>

                    {/* step 2 */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 relative shadow-sm">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-black text-lg mb-5">2</div>
                      <h4 className="font-bold text-gray-900 text-base leading-snug">Choose Stylized Preset</h4>
                      <p className="mt-2 text-sm text-gray-500 leading-relaxed font-normal">Select between corporate, startup leader, biometric passport, or business casual outfits.</p>
                    </div>

                    {/* step 3 */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 relative shadow-sm">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-black text-lg mb-5">3</div>
                      <h4 className="font-bold text-gray-900 text-base leading-snug">Instant Checkout &amp; Render</h4>
                      <p className="mt-2 text-sm text-gray-500 leading-relaxed font-normal">Pay once ($4.99) via Stripe Checkout. Download all 5 generated premium downloadable headshots.</p>
                    </div>

                  </div>
                </section>

                {/* 5. PRICING BUNDLE OVERVIEW */}
                <section id="pricing-banner-section" className="bg-gray-900 text-white py-20 rounded-3xl mx-4 sm:mx-8 px-6 sm:px-12 relative overflow-hidden">
                  
                  {/* Decorative mesh bg */}
                  <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
                  
                  <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
                    <div className="space-y-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-400 border border-blue-500/30">
                        Solo Creator Bundle
                      </span>
                      <h2 className="text-3xl font-extrabold sm:text-5xl leading-tight tracking-tight">One simple price. No hidden subscriptions.</h2>
                      <p className="text-sm text-gray-400 leading-relaxed font-normal max-w-md">
                        We don't force you into complex monthly SaaS contracts. Pay for what you generate. Unlocks all 5 variations matching biometric passport regulations and professional LinkedIn style cards.
                      </p>
                      
                      <div className="space-y-3 shrink-0 text-sm font-semibold max-w-xs">
                        <div className="flex items-center gap-2"><CheckCircle className="h-4.5 w-4.5 text-blue-400 shrink-0" /> Includes all 5 core studio styles</div>
                        <div className="flex items-center gap-2"><CheckCircle className="h-4.5 w-4.5 text-blue-400 shrink-0" /> Direct high-resolution download</div>
                        <div className="flex items-center gap-2"><CheckCircle className="h-4.5 w-4.5 text-blue-400 shrink-0" /> Safe SSL checkout encryption</div>
                      </div>
                    </div>

                    <div className="bg-white text-gray-900 rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-2xl space-y-6 max-w-md md:justify-self-end">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">STANDARD PASSPORT PACK</h4>
                          <span className="block text-4xl font-black text-gray-900 mt-2">$4.99 <span className="text-xs font-normal text-gray-400 uppercase tracking-wider">one-time charge</span></span>
                        </div>
                      </div>

                      <ul className="space-y-3 font-medium text-xs text-gray-600">
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Professional Business Headshot</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> LinkedIn Profile Photo Custom Size</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Passport Size Biometric Photo</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Clean Background Version</li>
                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Premium Studio Portrait</li>
                      </ul>

                      <button
                        id="btn-pricing-cta"
                        onClick={() => navigateToView(user ? "dashboard" : "login")}
                        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-100 transition active:scale-95 cursor-pointer"
                      >
                        Generate My headshot now
                      </button>

                      <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        <Lock className="h-3 w-3" /> Stripe checkout encryption active
                      </div>
                    </div>
                  </div>
                </section>

                {/* 6. FAQ COLLAPSE SEGMENT */}
                <section id="faq-landing-section">
                  <FaqSection />
                </section>

                {/* 7. TESTIMONIALS SLIDER SECTION */}
                <section id="testimonials-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                  <div className="text-center max-w-md mx-auto">
                    <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">Testimonials</h2>
                    <h3 className="mt-2 text-2xl font-extrabold text-gray-900 tracking-tight">Loved by Global Leaders</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 shadow-sm space-y-4">
                      <div className="flex gap-1 text-amber-500"><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /></div>
                      <p className="text-sm text-gray-600 leading-relaxed font-normal">
                        "I needed a high definition LinkedIn headshot in a rush. This app checked my selfie for blur, processed my corporate blazer and delivered 5 high-fidelity portraits in 15 seconds. Pure gold."
                      </p>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">Taylor Hudson</h4>
                        <p className="text-[10px] text-gray-400 font-semibold">VP of Marketing, Tech Corp</p>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 shadow-sm space-y-4">
                      <div className="flex gap-1 text-amber-500"><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /></div>
                      <p className="text-sm text-gray-600 leading-relaxed font-normal">
                        "Biometric passport compliance holds very strict rules. AI Headshot Pro aligned my profile framing perfectly and cleared UK requirements immediately. Fantastic SaaS app!"
                      </p>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">Sarah Jenkins</h4>
                        <p className="text-[10px] text-gray-400 font-semibold">Co-Founder, techstart.co</p>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-3xl p-6.5 shadow-sm space-y-4">
                      <div className="flex gap-1 text-amber-500"><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /><Star className="h-4 w-4 fill-amber-500" /></div>
                      <p className="text-sm text-gray-600 leading-relaxed font-normal">
                        "I'm a real estate agent and trustworthiness is everything. The business casual lighting renders generated here look extraordinarily professional and clear. Truly recommended!"
                      </p>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">Daniel Craig</h4>
                        <p className="text-[10px] text-gray-400 font-semibold">Realtor, Vanguard Real Estate</p>
                      </div>
                    </div>
                  </div>
                </section>

              </div>
            )}

            {/* ==========================================
                VIEW: DEDICATED PRICING PAGE
                ========================================== */}
            {currentView === "pricing" && (
              <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
                    Transparent Cost Outline
                  </span>
                  <h1 className="text-3xl font-extrabold text-gray-900 sm:text-5xl tracking-tight leading-none">Simple, one-time payment.</h1>
                  <p className="text-base text-gray-500 leading-relaxed">No recurring monthly fees. Generate premium downloadable high definition packs instantly.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Column 1 - Startup Solo */}
                  <div className="border border-gray-100 rounded-3xl bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-8">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">PREMIUM PASSPORT PACK</h4>
                      <span className="block text-3xl font-black text-gray-900 mt-2">$4.99 <span className="text-xs font-normal text-gray-400">one-time</span></span>
                      <p className="text-xs text-gray-400 mt-2">Perfect biometric compliant passport pack</p>
                    </div>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Biometric passport size layout</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Classic textured grey backdrop</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Clean Background Isolated file</li>
                    </ul>
                    <button
                      id="btn-pricing-p1"
                      onClick={() => navigateToView(user ? "dashboard" : "login")}
                      className="w-full py-3.5 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-2xl text-xs font-bold shadow-sm transition tracking-wide uppercase cursor-pointer"
                    >
                      Buy solo pack
                    </button>
                  </div>

                  {/* Column 2 - High Conversion Professional Bundle */}
                  <div className="border-2 border-blue-600 rounded-3xl bg-white p-6 sm:p-8 shadow-xl relative flex flex-col justify-between space-y-8">
                    <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full">
                      RECOMMENDED
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest">STUDIO MASTER BUNDLE</h4>
                      <span className="block text-4xl font-black text-gray-900 mt-2">$7.98 <span className="text-xs font-normal text-gray-400">one-time</span></span>
                      <p className="text-xs text-gray-400 mt-2">Complete set plus extra style expansions</p>
                    </div>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> All 5 standard outputs included</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> 2 Extra leadership style presets</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> 4K Resolution Downloader</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Secure SSL processing</li>
                    </ul>
                    <button
                      id="btn-pricing-p2"
                      onClick={() => navigateToView(user ? "dashboard" : "login")}
                      className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-blue-100 transition tracking-wide uppercase cursor-pointer"
                    >
                      Buy master bundle
                    </button>
                  </div>

                  {/* Column 3 - Enterprise / Bulk */}
                  <div className="border border-gray-100 rounded-3xl bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-8">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">ENTERPRISE TEAM BUNDLE</h4>
                      <span className="block text-3xl font-black text-gray-900 mt-2">$29.00 <span className="text-xs font-normal text-gray-400">one-time</span></span>
                      <p className="text-xs text-gray-400 mt-2">Designed for corporate boards and high teams</p>
                    </div>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Custom volume generation codes (up to 10 users)</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Unified company branding style matching</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" /> Priority 24/7 client ticket SLA</li>
                    </ul>
                    <button
                      id="btn-pricing-p3"
                      onClick={() => navigateToView("contact")}
                      className="w-full py-3.5 px-4 bg-gray-950 hover:bg-gray-800 text-white rounded-2xl text-xs font-bold shadow-sm transition tracking-wide uppercase cursor-pointer"
                    >
                      Contact enterprise
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* ==========================================
                VIEW: SEARCH Faq Section Page
                ========================================== */}
            {currentView === "faq" && (
              <div>
                <FaqSection />
              </div>
            )}

            {/* ==========================================
                VIEW: AUTH VIEW (LOGIN/REGISTER)
                ========================================== */}
            {currentView === "login" && (
              <div>
                <AuthView onAuthSuccess={handleAuthSuccess} setView={navigateToView} />
              </div>
            )}

            {/* ==========================================
                VIEW: DYNAMIC PERSISTENT DASHBOARD VIEW
                ========================================== */}
            {currentView === "dashboard" && (
              <div>
                <DashboardView user={user} setView={navigateToView} />
              </div>
            )}

            {/* ==========================================
                VIEW: CONTACT PAGE
                ========================================== */}
            {currentView === "contact" && (
              <div>
                <ContactView />
              </div>
            )}

            {/* ==========================================
                VIEW: POLICY VIEWS
                ========================================== */}
            {currentView === "privacy" && <PrivacyPolicy />}
            {currentView === "terms" && <TermsOfService />}

            {/* ==========================================
                VIEW: ADMINISTRATOR DATA AUDIT VIEW
                ========================================== */}
            {currentView === "admin" && (
              <div>
                <AdminView user={user} />
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Dynamic Sticky Footer */}
      <Footer setView={navigateToView} />

    </div>
  );
}

// Inline rating system helper
function StarsRating({ stars, className = "" }: { stars: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: stars }).map((_, idx) => (
        <Star key={idx} className="h-3 w-3 fill-current" />
      ))}
    </div>
  );
}
