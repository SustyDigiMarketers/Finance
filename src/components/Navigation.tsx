import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { 
  Building2, 
  Menu, 
  X, 
  Phone, 
  Settings, 
  User, 
  FileText, 
  HelpCircle, 
  Calculator, 
  Calendar,
  Layers,
  Facebook,
  Instagram,
  MessageCircle
} from "lucide-react";
import { SiteSettings } from "../types";

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (mode: boolean) => void;
  settings: SiteSettings;
}

export default function Navigation({ 
  currentTab, 
  setCurrentTab, 
  isAdminMode, 
  setIsAdminMode, 
  settings 
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navItems = [
    { id: "home", label: "Home", icon: Layers },
    { id: "calculators", label: "Tax Calculators", icon: Calculator },
    { id: "compliance", label: "Compliance & Guide", icon: Calendar },
    { id: "booking", label: "Book Consultation", icon: Calendar },
  ];

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/85 text-slate-900 shadow-sm transition-all duration-300 ${scrolled ? "py-0" : "py-1"}`}>
      {/* Top Banner & Mode Toggle */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, overflow: "hidden" }}
            transition={{ duration: 0.2 }}
            className="bg-brand-gradient px-4 py-2 text-xs font-semibold text-white flex flex-col sm:flex-row justify-between items-center gap-2 shadow-inner"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 font-sans">
                <Phone className="w-3.5 h-3.5" /> Call: {settings.phone}
              </span>
              <span className="hidden md:inline-block h-3 w-px bg-white/20"></span>
              <span className="hidden md:inline-block font-mono text-[11px]">GSTIN: {settings.gstin}</span>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-all hover:scale-110 p-1 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                title="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-all hover:scale-110 p-1 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/\+/g, "").replace(/\s/g, "")}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-all hover:scale-110 p-1 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                title="WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Header Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          {/* Logo Brand */}
          <div 
            onClick={() => { setCurrentTab("home"); setIsAdminMode(false); }} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Styled Logo matching the image's red/coral hexagon layout */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-gradient rounded-xl rotate-12 group-hover:rotate-45 transition-transform duration-500 shadow-sm shadow-purple-500/10"></div>
              <div className="absolute inset-0 bg-slate-900 rounded-xl -rotate-6 group-hover:rotate-0 transition-transform duration-500 opacity-5"></div>
              <div className="relative z-10 text-white font-bold text-sm font-display flex items-center justify-center">
                TS
              </div>
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900 font-display">
                Tax<span className="text-brand-gradient font-black">Shield</span>
              </span>
              <span className="block text-[9px] tracking-widest text-slate-400 font-mono uppercase font-bold">
                Advisors
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links - matching the exact typography and spacing of the image */}
          {!isAdminMode && (
            <nav className="hidden xl:flex space-x-1">
              {[
                { id: "home", label: "Home" },
                { id: "calculators", label: "Calculators" },
                { id: "compliance", label: "Compliance" },
                { id: "booking", label: "Consultation" },
                { id: "contact", label: "Contact Us" }
              ].map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-sm font-semibold transition-all duration-300 relative rounded-xl ${
                      isActive 
                        ? "text-[#d62976] font-bold bg-rose-50/30" 
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span 
                        layoutId="activeTabIndicator"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#d62976] rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Admin Header Title */}
          {isAdminMode && (
            <div className="hidden md:flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-xl border border-purple-100 text-xs font-semibold uppercase tracking-wider font-mono">
              <Settings className="w-4 h-4 animate-spin-slow" /> Admin Console Simulation
            </div>
          )}

          {/* Action Call Button / Let's Talk Button from image */}
          <div className="hidden xl:flex items-center gap-4">
            {!isAdminMode ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentTab("booking")}
                className="bg-brand-gradient text-white font-semibold py-2.5 px-6 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-lg cursor-pointer font-display"
              >
                Let's Talk
              </motion.button>
            ) : (
              <span className="text-slate-400 text-xs font-mono">
                Running in Sandbox
              </span>
            )}
          </div>

          {/* Mobile Hamburguer Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Navigation Tray */}
      <AnimatePresence>
        {isOpen && !isAdminMode && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="xl:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive 
                        ? "bg-rose-50/50 text-[#d62976] border border-rose-100/40" 
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 px-4">
                <button
                  onClick={() => {
                    setCurrentTab("booking");
                    setIsOpen(false);
                  }}
                  className="w-full text-center bg-brand-gradient text-white font-semibold py-3 rounded-xl text-sm shadow-md"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading / Scroll progress indicator at the very top of the page */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-brand-gradient origin-left z-[9999] pointer-events-none" 
        style={{ scaleX }} 
      />
    </header>
  );
}

// Master company Footer Component
export function Footer({ setCurrentTab, settings }: { setCurrentTab: (tab: string) => void, settings: SiteSettings }) {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand & Address (5 columns wide) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center font-bold text-white font-display shadow-sm">
                TS
              </div>
              <div>
                <span className="block text-slate-900 font-black text-lg tracking-tight font-display">
                  Tax<span className="text-[#d62976]">Shield</span>
                </span>
                <span className="block text-[9px] tracking-widest text-slate-400 font-mono uppercase font-bold">
                  Advisors
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              {settings.tagline} Registered statutory Chartered Accountants ensuring audit compliance, corporate accounting correctness, and legal safety for enterprise organizations across India.
            </p>

          </div>

          {/* Quick links (3 columns wide) */}
          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-bold text-xs mb-6 tracking-wider uppercase font-display">Expertise</h4>
            <ul className="space-y-3.5 text-xs">
              <li>
                <button onClick={() => setCurrentTab("home")} className="hover:text-[#d62976] transition-colors text-left cursor-pointer text-slate-500 hover:font-semibold">
                  Home Landing
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("calculators")} className="hover:text-[#d62976] transition-colors text-left cursor-pointer text-slate-500 hover:font-semibold">
                  Tax Estimators
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("compliance")} className="hover:text-[#d62976] transition-colors text-left cursor-pointer text-slate-500 hover:font-semibold">
                  Statutory Calendar
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab("booking")} className="hover:text-[#d62976] transition-colors text-left cursor-pointer text-slate-500 hover:font-semibold">
                  Partner Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Contact info and Newsletter (4 columns wide) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-slate-900 font-bold text-xs tracking-wider uppercase font-display mb-6">Head Office</h4>
            <p className="text-xs text-slate-500 leading-normal">
              {settings.address}
            </p>
            <div className="text-xs space-y-2">
              <p className="text-slate-400 font-mono text-[10px] uppercase font-bold">Direct Channels</p>
              <p>Email: <a href={`mailto:${settings.email}`} className="text-[#d62976] hover:underline font-medium">{settings.email}</a></p>
              <p>WhatsApp Support: <span className="text-slate-600 font-mono font-semibold">{settings.whatsapp}</span></p>
              <p>Office Hours: <span className="text-slate-600 font-mono font-semibold">{settings.officeHours}</span></p>
            </div>
            <div className="pt-2 flex gap-3">
              <span className="text-[10px] uppercase tracking-wider font-semibold font-mono text-[#d62976] bg-rose-500/5 border border-rose-500/10 px-2.5 py-1 rounded">
                ✔ ICAI Compliant Website
              </span>
            </div>
          </div>
        </div>



        {/* Bottom copyright */}
        <div className="border-t border-slate-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {settings.companyName}. All Rights Reserved. Powered with Accounting by SustyDigimarketers</p>
        </div>
      </div>
    </footer>
  );
}
