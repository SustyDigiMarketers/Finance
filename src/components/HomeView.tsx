import React, { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Clock, 
  Shield, 
  Award, 
  Briefcase,
  Smartphone,
  MessageSquare,
  Sparkles,
  Download,
  Check,
  Building2,
  Calendar,
  Layers,
  Star,
  Facebook,
  Send,
  Linkedin,
  ChevronRight
} from "lucide-react";
import { TESTIMONIALS, COMPLIANCE_DEADLINES } from "../data";
import { Enquiry, SiteSettings } from "../types";

function AnimatedCounter({ value, duration = 1200 }: { value: string | number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  const numString = String(value);
  const match = numString.match(/^([\d,.]+)(.*)$/);
  const targetNum = match ? parseFloat(match[1].replace(/,/g, "")) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      setCount(Math.floor(easeProgress * targetNum));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetNum);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, targetNum, duration]);

  const formattedCount = numString.includes(",") ? count.toLocaleString("en-IN") : count;

  return (
    <span ref={elementRef}>
      {formattedCount}
      {suffix}
    </span>
  );
}

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
  settings: SiteSettings;
  onAddEnquiry: (enquiry: any) => Promise<void>;
}

export default function HomeView({ setCurrentTab, settings, onAddEnquiry }: HomeViewProps) {
  // Callback states
  const [callbackName, setCallbackName] = useState("");
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackService, setCallbackService] = useState("GST Registration");
  const [callbackTime, setCallbackTime] = useState("Morning (10:00 AM - 1:00 PM)");
  const [isSubmittingCallback, setIsSubmittingCallback] = useState(false);
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  // Lead magnet states
  const [leadEmail, setLeadEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Phone Call Modal State
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  // Selected portfolio category
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState("All");

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackName || !callbackPhone) return;

    setIsSubmittingCallback(true);
    try {
      await onAddEnquiry({
        name: callbackName,
        phone: callbackPhone,
        service: callbackService,
        message: `Callback requested. Preferred Time slot: ${callbackTime}.`,
      });
      setCallbackSuccess(true);
      setCallbackName("");
      setCallbackPhone("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingCallback(false);
    }
  };

  const handleLeadMagnetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadEmail) return;

    setIsDownloading(true);
    try {
      await onAddEnquiry({
        name: leadName,
        email: leadEmail,
        phone: "+91 00000 00000",
        service: "Lead Magnet Download",
        message: "Downloaded the FY 2026-27 Ultimate Tax Planning Guide PDF.",
      });
      setTimeout(() => {
        setLeadSuccess(true);
        setIsDownloading(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setIsDownloading(false);
    }
  };

  const portfolioItems = [
    {
      id: "p1",
      category: "Incorporations",
      title: "FinTech Enterprise Setup & compliance Strategy",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=500",
      tag: "Incorporation"
    },
    {
      id: "p2",
      category: "GST Clients",
      title: "E-Commerce Logistics GSTIN Protection System",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=500",
      tag: "GST Strategy"
    },
    {
      id: "p3",
      category: "Audits Managed",
      title: "Corporate Audit & Transnational Tax Alignment",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=500",
      tag: "Tax Audit"
    },
    {
      id: "p4",
      category: "Tax Litigations",
      title: "Scrutiny Assessment Rebuttal & Legal Protection",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=500",
      tag: "Litigation"
    },
    {
      id: "p5",
      category: "Incorporations",
      title: "Manufacturing Unit LLP Formation & ROC filings",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=500",
      tag: "LLP Setup"
    },
    {
      id: "p6",
      category: "GST Clients",
      title: "Multi-State Corporate GSTR Reconcile System",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=500",
      tag: "GST Audit"
    }
  ];

  const filteredPortfolio = selectedPortfolioCategory === "All"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedPortfolioCategory);

  const shouldReduceMotion = useReducedMotion();

  // Consistent premium cubic-bezier easing curve
  const premiumEase = [0.16, 1, 0.3, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: premiumEase
      }
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-white">
      
      {/* 1. HERO SECTION - styled precisely with an advanced corporate feel */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-20 md:pb-28 bg-gradient-to-b from-slate-500/[0.02] via-white to-white border-b border-slate-200/80 corporate-grid-bg">
        
        {/* Extremely subtle animated background elements (gradient movement, floating shapes, ambient glow) */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                y: [-8, 8, -8],
                x: [-4, 4, -4],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gradient-to-tr from-rose-400/5 to-indigo-400/5 blur-3xl pointer-events-none select-none z-0"
            />
            <motion.div
              animate={{
                y: [8, -8, 8],
                x: [4, -4, 4],
              }}
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-10 right-20 w-96 h-96 rounded-full bg-gradient-to-br from-blue-300/5 to-purple-400/5 blur-3xl pointer-events-none select-none z-0"
            />
          </>
        )}

        {/* Top-Right Light Blue Diagonal Dash Pattern */}
        <div className="absolute top-8 right-8 w-48 h-48 opacity-20 hidden md:block select-none pointer-events-none">
          <svg viewBox="0 0 100 100" className="text-slate-300 w-full h-full">
            <line x1="10" y1="10" x2="10" y2="30" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="20" y1="10" x2="20" y2="40" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="30" y1="10" x2="30" y2="50" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="40" y1="10" x2="40" y2="60" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="50" y1="10" x2="50" y2="70" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="60" y1="10" x2="60" y2="60" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="70" y1="10" x2="70" y2="50" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="80" y1="10" x2="80" y2="40" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="90" y1="10" x2="90" y2="30" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Top-Left Diagonal Dash Pattern */}
        <div className="absolute top-24 left-4 w-32 h-32 opacity-15 hidden md:block select-none pointer-events-none">
          <svg viewBox="0 0 100 100" className="text-slate-300 w-full h-full">
            <line x1="10" y1="10" x2="30" y2="10" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="10" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="10" y1="30" x2="50" y2="30" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="10" y1="40" x2="40" y2="40" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <line x1="10" y1="50" x2="30" y2="50" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content Column with Staggered Entrance Reveal */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-6 space-y-8"
            >
              <motion.div variants={itemVariants} className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/5 border border-rose-500/10 rounded-full">
                  <span className="w-1.5 h-1.5 bg-[#d62976] rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold text-[#d62976] uppercase tracking-widest font-mono">ICAI Partnered Statutory Firm</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 font-display">
                  <span className="block text-brand-gradient">Expert Corporate Tax</span>
                  <span className="block text-slate-900">&amp; Compliance</span>
                </h1>
              </motion.div>

              <motion.p variants={itemVariants} className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
                Empowering corporate enterprises, fast-growing LLPs, and startups across India with comprehensive tax planning, seamless GST audits, accurate bookkeeping, and lightning-fast company incorporations. Our certified Chartered Accountants secure your business with 100% compliant filings.
              </motion.p>

              {/* Standardized Action Buttons with Premium Hover Cursor Feedback */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
                {/* Primary CTA with icon sliding hover feedback */}
                <button
                  onClick={() => setCurrentTab("booking")}
                  className="bg-brand-gradient text-white font-bold px-8 py-3.5 rounded-xl text-xs tracking-wider uppercase shadow-md shadow-purple-500/10 hover:shadow-lg active:scale-[0.98] transition-all duration-250 cursor-pointer border border-white/10 flex items-center gap-2 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200 ease-out" />
                  </span>
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
                </button>
                {/* Secondary CTA - Gradient Border, Gradient Text, Fills with Gradient on Hover */}
                <button
                  onClick={() => setCurrentTab("contact")}
                  className="relative p-[1.5px] rounded-xl bg-brand-gradient hover:shadow-md transition-all duration-250 group active:scale-[0.98] transform cursor-pointer inline-block"
                >
                  <span className="block px-8 py-3 bg-white group-hover:bg-transparent rounded-[10px] transition-all duration-250 text-xs font-bold tracking-wider uppercase">
                    <span className="text-brand-gradient group-hover:text-white transition-colors duration-250">
                      Contact Us
                    </span>
                  </span>
                </button>
              </motion.div>

              {/* Trust badges below buttons */}
              <motion.div variants={itemVariants} className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 font-mono font-bold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#d62976]" /> qualified Chartered Accountants
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#d62976]" /> Secure Document Vault
                </span>
              </motion.div>
            </motion.div>

            {/* Right Display Column with CA Professional Image matching layout */}
            <motion.div 
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: premiumEase }}
              className="lg:col-span-6 relative flex justify-center z-10"
            >
              
              {/* Overlapping Circles in background matching the image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 rounded-full border-2 border-dashed border-rose-100/50 animate-spin-slow pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-slate-100 pointer-events-none" />
              <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

              {/* Main Showcase Image Frame */}
              <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl bg-white/50 border border-slate-200/80 z-10 p-1.5">
                <img 
                  src="/Pic/July Posts.png" 
                  alt="TaxShield Advisors Showcase" 
                  className="w-full h-auto rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Review Badge on the left */}
              <div className="absolute left-2 sm:-left-8 top-16 bg-white border border-slate-200/60 p-3 rounded-2xl shadow-md premium-shadow flex items-center gap-3 z-20 hover:scale-104 active:scale-[0.98] transition-transform duration-200">
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-rose-100">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Client Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex gap-0.5 text-amber-500">
                    <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                    <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                    <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                    <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                    <Star className="w-3 h-3 fill-amber-500 stroke-none" />
                  </div>
                  <span className="block text-[10px] font-extrabold text-slate-900 font-display">2k+ Corporate Reviews</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Trust Indicators Ribbon - 4 columns for beautiful visual balance */}
          <motion.div 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: premiumEase }}
            className="mt-16 pt-8 border-t border-slate-200/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-center z-10 relative"
          >
            <div className="p-4 bg-white/40 backdrop-blur rounded-2xl border border-slate-100 shadow-sm">
              <span className="block text-3xl font-black text-brand-gradient font-display">
                <AnimatedCounter value="10+" />
              </span>
              <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider mt-1">Industry Experience</span>
            </div>
            <div className="p-4 bg-white/40 backdrop-blur rounded-2xl border border-slate-100 shadow-sm">
              <span className="block text-3xl font-black text-[#d62976] font-display">
                <AnimatedCounter value="1,200+" />
              </span>
              <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider mt-1">Corporate Clients</span>
            </div>
            <div className="p-4 bg-white/40 backdrop-blur rounded-2xl border border-slate-100 shadow-sm">
              <span className="block text-3xl font-black text-[#962fbf] font-display">
                <AnimatedCounter value="2,500+" />
              </span>
              <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider mt-1">GST Returns Filed</span>
            </div>
            <div className="p-4 bg-white/40 backdrop-blur rounded-2xl border border-slate-100 shadow-sm">
              <span className="block text-3xl font-black text-[#fa7e1e] font-display">
                <AnimatedCounter value="99.8%" />
              </span>
              <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider mt-1">Compliance Rate</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. ABOUT ME SECTION - matching the second block of the image */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Portrait with overlapping background circles */}
            <motion.div 
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55, ease: premiumEase }}
              className="lg:col-span-5 relative flex justify-center"
            >
              
              {/* Overlapping colored graphic circles exactly like the image */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-gradient rounded-full opacity-80 z-0 shadow-lg" />
              <div className="absolute top-10 -right-6 w-24 h-24 bg-gradient-to-tr from-[#962fbf] to-[#fa7e1e] rounded-full opacity-30 z-0 shadow-md" />
              <div className="absolute -top-10 left-10 w-20 h-20 bg-slate-200 rounded-full opacity-50 z-0" />

              {/* Portrait frame pointing or looking forward */}
              <div className="relative w-72 h-88 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl bg-slate-50 z-10">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                  alt="Managing CA Partner" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

            </motion.div>

            {/* Right Column: Title and Skill Sliders with staggered reveal */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-7 space-y-6"
            >
              <motion.div variants={itemVariants} className="space-y-2">
                <h2 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight text-brand-gradient">About Our Team</h2>
                <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider font-display">
                  Passionate Tax Advisors with a Creative Approach to Corporate Compliances & Financial Strategy
                </p>
              </motion.div>

              {/* Progress Bars styled exactly like the image with brand gradient accents */}
              <div className="space-y-6 pt-4">
                
                {/* Slider 1: Red/Rose (UX equivalent) */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                    <span className="font-display flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#d62976] animate-pulse" /> GST Audit & Advisory</span>
                    <span className="font-mono text-[#d62976]">95%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-visible">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "95%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-brand-gradient rounded-full"
                    />
                    {/* Thumb circle handle */}
                    <motion.div 
                      initial={{ left: 0 }}
                      whileInView={{ left: "95%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-white border-2 border-[#d62976] rounded-full shadow-md z-10"
                    />
                  </div>
                </motion.div>

                {/* Slider 2: Gold/Orange (Website Design equivalent) */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                    <span className="font-display flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#fa7e1e] animate-pulse" /> Corporate Tax Optimization</span>
                    <span className="font-mono text-[#fa7e1e]">98%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-visible">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "98%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-brand-gradient rounded-full"
                    />
                    {/* Thumb circle handle */}
                    <motion.div 
                      initial={{ left: 0 }}
                      whileInView={{ left: "98%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-white border-2 border-[#fa7e1e] rounded-full shadow-md z-10"
                    />
                  </div>
                </motion.div>

                {/* Slider 3: Charcoal Gray (App Design equivalent) */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                    <span className="font-display flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#962fbf] animate-pulse" /> Startup Incorporations</span>
                    <span className="font-mono text-[#962fbf]">90%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-visible">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "90%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-brand-gradient rounded-full"
                    />
                    {/* Thumb circle handle */}
                    <motion.div 
                      initial={{ left: 0 }}
                      whileInView={{ left: "90%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-white border-2 border-[#962fbf] rounded-full shadow-md z-10"
                    />
                  </div>
                </motion.div>

                {/* Slider 4: Royal Blue (Graphic Design equivalent) */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900">
                    <span className="font-display flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#4f5bd5] animate-pulse" /> Virtual CFO Retainers</span>
                    <span className="font-mono text-[#4f5bd5]">85%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-visible">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-brand-gradient rounded-full"
                    />
                    {/* Thumb circle handle */}
                    <motion.div 
                      initial={{ left: 0 }}
                      whileInView={{ left: "85%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-white border-2 border-[#4f5bd5] rounded-full shadow-md z-10"
                    />
                  </div>
                </motion.div>

              </div>

              {/* Core Values / Stats overlay */}
              <motion.div variants={itemVariants} className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-purple-500/5 rounded-xl border border-purple-100">
                  <span className="block text-2xl font-extrabold text-brand-gradient font-display">
                    <AnimatedCounter value="2,500+" />
                  </span>
                  <span className="block text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">Tax Returns</span>
                </div>
                <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-100">
                  <span className="block text-2xl font-extrabold text-[#d62976] font-display">
                    <AnimatedCounter value="1,200+" />
                  </span>
                  <span className="block text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">Clients</span>
                </div>
                <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-100">
                  <span className="block text-2xl font-extrabold text-[#fa7e1e] font-display">
                    <AnimatedCounter value="10+" />
                  </span>
                  <span className="block text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">Experience</span>
                </div>
              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. DYNAMIC SERVICES GRID - premium corporate multi-column layout */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200/50">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-bold text-[#d62976] bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-widest font-mono">Our Expertise</span>
            <h2 className="text-4xl font-black text-slate-900 font-display tracking-tight leading-tight">Professional Advisory &amp; Assurance Services</h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-2xl mx-auto">
              We offer comprehensive financial engineering, corporate restructuring, and statutory compliance frameworks led by experienced Chartered Accountants.
            </p>
          </motion.div>

          {/* 4 Cards structured precisely with equal heights, clean internal spacing, and soft hover effect */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1: GST Protection & Assurance */}
            <motion.div 
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
              transition={{ duration: 0.2, ease: premiumEase }}
              className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm flex flex-col justify-between h-full group cursor-pointer"
            >
              <div className="space-y-6">
                <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center border border-purple-100 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all duration-200">
                  <Layers className="w-7 h-7 text-[#833ab4] group-hover:text-white transition-all duration-200" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-slate-900 font-extrabold text-lg font-display group-hover:text-[#4f5bd5] transition-colors duration-200">GST Compliance &amp; Audit</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    End-to-end statutory GST filing, annual GSTR-9/9C reconciliation, tax refund processing, and robust representation before tax departments.
                  </p>
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button onClick={() => setCurrentTab("booking")} className="text-xs font-bold text-slate-900 group-hover:text-[#d62976] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                  Book Consultation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </motion.div>

            {/* Card 2: Corporate Setups & Incorporations */}
            <motion.div 
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
              transition={{ duration: 0.2, ease: premiumEase }}
              className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 bg-brand-gradient text-white text-[9px] font-mono font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                Popular
              </div>
              <div className="space-y-6">
                <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center shadow-sm">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-slate-900 font-extrabold text-lg font-display group-hover:text-[#962fbf] transition-colors duration-200">Corporate Incorporation</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Fast-track SPICe+ private limited company setups, LLP registrations, startup tax-exemption approvals, and post-incorporation advisory.
                  </p>
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button onClick={() => setCurrentTab("booking")} className="text-xs font-bold text-slate-900 group-hover:text-[#d62976] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                  Book Consultation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </motion.div>

            {/* Card 3: Tax Planning & Optimization */}
            <motion.div 
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
              transition={{ duration: 0.2, ease: premiumEase }}
              className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm flex flex-col justify-between h-full group cursor-pointer"
            >
              <div className="space-y-6">
                <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center border border-pink-100 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all duration-200">
                  <TrendingUp className="w-7 h-7 text-[#d62976] group-hover:text-white transition-all duration-200" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-slate-900 font-extrabold text-lg font-display group-hover:text-[#d62976] transition-colors duration-200">Tax Optimization &amp; ITR</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Strategic corporate tax planning, customized regime evaluation, corporate tax returns (ITR-6), transfer pricing, and TDS optimization.
                  </p>
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button onClick={() => setCurrentTab("booking")} className="text-xs font-bold text-slate-900 group-hover:text-[#d62976] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                  Book Consultation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </motion.div>

            {/* Card 4: Virtual CFO Retainers */}
            <motion.div 
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
              transition={{ duration: 0.2, ease: premiumEase }}
              className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm flex flex-col justify-between h-full group cursor-pointer"
            >
              <div className="space-y-6">
                <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center border border-amber-100 group-hover:bg-brand-gradient group-hover:text-white group-hover:border-transparent transition-all duration-200">
                  <Shield className="w-7 h-7 text-[#fa7e1e] group-hover:text-white transition-all duration-200" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-slate-900 font-extrabold text-lg font-display group-hover:text-[#fa7e1e] transition-colors duration-200">Virtual CFO retainer</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Dedicated senior CA partners managing management reports, cash flows, ledger reconciliations, internal control audits, and scaling advice.
                  </p>
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button onClick={() => setCurrentTab("booking")} className="text-xs font-bold text-slate-900 group-hover:text-[#d62976] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                  Book Consultation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </motion.div>

          </motion.div>

        </motion.div>
      </section>

      {/* 4. MY PORTFOLIO SECTION - matching the bottom section of the image */}
      <section id="portfolio-section" className="py-20 bg-white border-b border-slate-100">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          
          <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-4xl font-black text-slate-950 font-display tracking-tight">Our Corporate Portfolio</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Explore a collection of our corporate setups, certified tax clearances, and audit portfolios, each crafted to deliver seamless compliance.
            </p>
          </motion.div>

          {/* Category Tabs rounded pill buttons matching the image */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-10">
            {["All", "GST Clients", "Incorporations", "Audits Managed", "Tax Litigations"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedPortfolioCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold font-sans transition-all duration-300 border cursor-pointer ${
                  selectedPortfolioCategory === cat
                    ? "bg-brand-gradient border-transparent text-white shadow-sm shadow-purple-500/10"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Portfolio grid with clean premium cards */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPortfolio.map((item) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
                transition={{ duration: 0.2, ease: premiumEase }}
                className="bg-white text-slate-800 rounded-xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col h-full group cursor-pointer"
              >
                {/* Image panel representing completed filings/ledgers */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/5 group-hover:bg-transparent transition-all z-10"></div>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-4 left-4 bg-brand-gradient text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider z-20 shadow-sm">
                    {item.tag}
                  </span>
                </div>
                {/* Text section */}
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-[#d62976] font-bold uppercase tracking-widest">{item.category}</span>
                    <h4 className="text-base font-bold tracking-tight text-slate-900 group-hover:text-[#d62976] transition-colors font-display line-clamp-2">
                      {item.title}
                    </h4>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">Verified Submission</span>
                    <button 
                      onClick={() => setCurrentTab("booking")}
                      className="text-xs text-[#962fbf] hover:text-[#d62976] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      View Audit Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </section>

      {/* 5. LIVE DEADLINES & COMPLIANCE CALENDAR WIDGET */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200/50">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden">
            <div className="absolute -top-3 -right-3 bg-rose-50 text-[#d62976] border border-rose-100 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
              Live Compliance Calendar
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div variants={itemVariants} className="lg:col-span-4 space-y-4">
                <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">Real-time Deadlines</span>
                <h3 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight">Active Filing Deadlines</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Never miss an incorporation or tax filing deadline. We keep your corporate entity 100% compliant with real-time tracking.
                </p>
                <button
                  onClick={() => setCurrentTab("compliance")}
                  className="bg-brand-gradient text-white font-bold px-6 py-2.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-sm cursor-pointer group flex items-center gap-1.5 hover:opacity-95"
                >
                  View All Guidelines <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </motion.div>

              <motion.div variants={containerVariants} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPLIANCE_DEADLINES.slice(0, 4).map((dl) => (
                  <motion.div 
                    key={dl.id} 
                    variants={itemVariants}
                    whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.01 }}
                    transition={{ duration: 0.2, ease: premiumEase }}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex flex-col justify-between hover:border-rose-200 cursor-pointer"
                  >
                    <div>
                      <span className="text-[9px] font-mono font-extrabold bg-rose-50 text-[#d62976] px-2.5 py-1 rounded-full uppercase border border-rose-100">
                        {dl.category}
                      </span>
                      <h4 className="text-slate-900 font-bold text-xs mt-3 font-display">{dl.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 leading-normal">{dl.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-right">
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Due Date:</span>
                      <span className="text-xs font-extrabold text-brand-gradient font-mono">{dl.deadline}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* 6. LEAD MAGNET DOWNLOAD PANEL */}
      <section className="py-16 bg-white border-b border-slate-100">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <motion.div variants={itemVariants} className="lg:col-span-7 space-y-4 relative">
              <span className="text-[10px] font-mono font-extrabold bg-purple-50 text-[#833ab4] px-3 py-1.5 rounded-full uppercase border border-purple-100">
                Free Resource Guide
              </span>
              <h3 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight leading-none">
                Get the Ultimate Corporate Tax Guide
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Save lakhs legally with our downloadable tax checklist. Uncovers standard business write-offs, startup exemptions under Section 80-IAC, and GST return validation tips.
              </p>
              <ul className="text-xs text-slate-600 space-y-2 pt-2 font-sans">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d62976] shrink-0" /> List of deductible corporate expenses
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d62976] shrink-0" /> GST HSN rate finder cheat-sheet
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d62976] shrink-0" /> Absolute filing compliance timeline
                </li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-xl relative shadow-sm">
              {leadSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-[#d62976]" />
                  </div>
                  <h4 className="text-slate-900 font-bold text-sm">Download Ready!</h4>
                  <p className="text-slate-500 text-xs">
                    We've sent the PDF guide to your inbox. An advisor has also logged this download.
                  </p>
                  <a
                    href="#download"
                    onClick={(e) => { e.preventDefault(); alert("Simulating Guide Download: 'TaxShield_Corporate_Tax_Guide_2026.pdf' downloaded successfully."); }}
                    className="inline-block bg-brand-gradient text-white font-bold px-4 py-2 rounded-xl text-xs tracking-wider uppercase transition-all shadow-sm cursor-pointer hover:opacity-95"
                  >
                    Click to Open PDF
                  </a>
                </div>
              ) : (
                <form onSubmit={handleLeadMagnetSubmit} className="space-y-4">
                  <h4 className="text-slate-950 font-black text-sm uppercase tracking-wider mb-2 font-display text-slate-900">Instant PDF Download</h4>
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Work Email Address</label>
                    <input
                      type="email"
                      required
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="e.g. rahul@business.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isDownloading}
                    className="w-full bg-brand-gradient text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm mt-2 font-display uppercase tracking-widest hover:opacity-95"
                  >
                    {isDownloading ? (
                      "Generating Guide..."
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> Get Guide (Free PDF)
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-24 bg-[#F8FAFC] border-b border-slate-200/50">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">Success Stories</span>
            <h2 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight">Verified Client Reviews</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              We manage regulatory compliances for fast-growing Indian companies. Here is what directors have to say about our statutory services.
            </p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: premiumEase }}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:shadow-md cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-yellow-400 text-sm">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-slate-800 font-bold text-xs">{t.name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono font-semibold">{t.role}</p>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-bold bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                    Google Verified
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* 8. REQUEST CALLBACK FORM PANEL */}
      <section className="py-20 bg-white">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6 relative">
              <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">No-Obligation Callback</span>
              <h2 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
                Request a Free 15-Min Regulatory Audit
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Struggling with a complicated tax question or want to audit your GST ledger? Fill out our callback request, and a qualified Chartered Accountant will phone you within 2 working hours.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center shrink-0 text-[#d62976] text-xs font-bold">
                    ✓
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Absolute data confidentiality guaranteed. No persistent spam marketing lists.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center shrink-0 text-[#d62976] text-xs font-bold">
                    ✓
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Dedicated qualified CA representative assigned for clean corporate compliance.</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="lg:col-span-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-xl relative shadow-sm">
              {callbackSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7 text-[#d62976] animate-bounce" />
                  </div>
                  <h3 className="text-slate-900 font-bold text-lg">Callback Registered!</h3>
                  <p className="text-slate-500 text-xs max-w-sm mx-auto">
                    Our Senior Partner has logged this inquiry. You will receive a direct call in the chosen time window.
                  </p>
                  <button
                    onClick={() => setCallbackSuccess(false)}
                    className="text-xs text-[#962fbf] hover:underline mt-2 cursor-pointer font-mono font-bold"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={callbackName}
                        onChange={(e) => setCallbackName(e.target.value)}
                        placeholder="e.g. Anand Mahindra"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={callbackPhone}
                        onChange={(e) => setCallbackPhone(e.target.value)}
                        placeholder="e.g. +91 99999 88888"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Consulting Area Needed</label>
                    <select
                      value={callbackService}
                      onChange={(e) => setCallbackService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    >
                      <option value="GST Registration">GST Registration Setup</option>
                      <option value="GST Return Filing">GST Return Audit & Filing</option>
                      <option value="Income Tax return">Income Tax Filing (ITR)</option>
                      <option value="Company Registration">New Startup Incorporation</option>
                      <option value="Tax Notice Support">TDS filings or Legal Notices</option>
                      <option value="Audit & Bookkeeping">Corporate Bookkeeping & CFO Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Preferred Callback Slot</label>
                    <select
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    >
                      <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                      <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                      <option value="Evening (5:00 PM - 6:30 PM)">Evening (5:00 PM - 6:30 PM)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingCallback}
                    className="w-full bg-brand-gradient text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm mt-2 uppercase tracking-widest font-display hover:opacity-95"
                  >
                    {isSubmittingCallback ? "Registering Callback..." : "Request Call Back Now"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Phone Call Modal Dialog Simulator */}
      {showPhoneModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 max-w-sm w-full rounded-xl p-6 relative shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto text-[#d62976]">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-slate-900 font-bold text-lg font-display">Contact Advisors</h3>
            <p className="text-slate-500 text-xs">
              Direct connection with our administrative desk:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[#962fbf] font-mono text-base font-bold">
              {settings.phone}
            </div>
            <p className="text-[10px] text-slate-400 font-mono font-bold">
              Working Hours: {settings.officeHours}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPhoneModal(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
              <a
                href={`tel:${settings.phone}`}
                className="flex-1 bg-brand-gradient text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:opacity-95"
              >
                Call Line Now
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
