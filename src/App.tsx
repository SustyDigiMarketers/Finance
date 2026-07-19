import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import Navigation, { Footer } from "./components/Navigation";
import HomeView from "./components/HomeView";
import CalculatorsView from "./components/CalculatorsView";
import ComplianceView from "./components/ComplianceView";
import BookingView from "./components/BookingView";
import ContactView from "./components/ContactView";


// Brand Center & Error views
import BrandCenterView from "./components/BrandCenterView";
import { Error403View, Error404View, Error500View } from "./components/ErrorViews";

// Policies
import PrivacyPolicyView from "./components/PrivacyPolicyView";
import TermsView from "./components/TermsView";
import RefundView from "./components/RefundView";
import CookiesView from "./components/CookiesView";

import { SiteSettings, Enquiry, Appointment, UploadedDoc } from "./types";

const defaultSettings: SiteSettings = {
  companyName: "TaxShield Advisors",
  tagline: "Expert Tax, Accounting & Business Compliance Partner",
  gstin: "07AAAAA1111A1Z1",
  pan: "AAAAA1111A",
  phone: "+91 98111 22222",
  whatsapp: "+91 98111 22222",
  email: "consult@taxshield.in",
  address: "Suite 405, 4th Floor, Connaught Place, New Delhi, Delhi 110001",
  officeHours: "Monday - Saturday: 9:30 AM - 6:30 PM",
  socialLinks: {
    linkedin: "https://linkedin.com/company/taxshield",
    twitter: "https://twitter.com/taxshield",
    facebook: "https://facebook.com/taxshield",
    youtube: "https://youtube.com/taxshield"
  }
};

function IntroLoader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: "easeInOut" }}
      className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center"
    >
      <div className="space-y-6 text-center">
        {/* Animated brand logo matching Navigation.tsx hexagon layout */}
        <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
          <motion.div 
            animate={shouldReduceMotion ? {} : { 
              rotate: [12, 45, 12],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 2.0, 
              ease: "easeInOut", 
              repeat: Infinity 
            }}
            className="absolute inset-0 bg-brand-gradient rounded-2xl shadow-lg shadow-purple-500/20"
          />
          <div className="relative z-10 text-white font-black text-xl font-display">
            TS
          </div>
        </div>

        <div className="space-y-2">
          <motion.h1 
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl font-extrabold tracking-tight text-slate-900 font-display"
          >
            Tax<span className="text-brand-gradient font-black">Shield</span> Advisors
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="text-xs tracking-widest text-slate-500 font-mono uppercase font-bold"
          >
            Securing Financial Futures
          </motion.p>
        </div>

        {/* Brand progress bar animation */}
        <div className="w-48 h-1 bg-slate-100 rounded-full mx-auto overflow-hidden relative">
          <motion.div 
            initial={shouldReduceMotion ? { left: 0 } : { left: "-100%" }}
            animate={shouldReduceMotion ? {} : { left: "100%" }}
            transition={{ 
              duration: 1.2, 
              ease: "easeInOut", 
              repeat: Infinity 
            }}
            className="absolute top-0 bottom-0 w-1/2 bg-brand-gradient rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

const DEFAULT_ENQUIRIES: Enquiry[] = [
  { id: "e1", name: "Ananya Sharma", email: "ananya@example.com", phone: "+91 98765 43210", service: "GST Registration", message: "Starting a new IT consulting firm. Need GST registration on priority.", date: "04/07/2026", status: "New" },
  { id: "e2", name: "Rajesh Patel", email: "rajesh@patelmetals.com", phone: "+91 91234 56789", service: "Income Tax Return Filing", message: "Need to file ITR-3 for my manufacturing business. Last year turnover was 1.2 Cr.", date: "03/07/2026", status: "Contacted" },
  { id: "e3", name: "Vikram Malhotra", email: "vikram@fintechstart.io", phone: "+91 99999 88888", service: "Company Incorporation", message: "Looking to incorporate a Private Limited Company with 3 directors.", date: "02/07/2026", status: "Completed" }
];

const DEFAULT_APPOINTMENTS: Appointment[] = [
  { id: "a1", name: "Amit Verma", email: "amit.verma@techcorp.in", phone: "+91 88888 77777", service: "Tax Planning & Advisory", date: "2026-07-08", time: "11:00 AM", documents: ["PAN_Card.pdf", "Form_16_FY25.pdf"], status: "Confirmed", paidAmount: 500 },
  { id: "a2", name: "Priya Nair", email: "priya.nair@freelancer.com", phone: "+91 77777 66666", service: "GST Notice Response", date: "2026-07-09", time: "03:30 PM", documents: ["GST_Notice_2026_01.pdf"], status: "Pending", paidAmount: 0 }
];

const DEFAULT_DOCUMENTS = [
  { id: "d1", name: "PAN_Card.pdf", size: "1.2 MB", type: "PDF", uploadedBy: "Amit Verma", date: "2026-07-04", category: "KYC" },
  { id: "d2", name: "Form_16_FY25.pdf", size: "3.4 MB", type: "PDF", uploadedBy: "Amit Verma", date: "2026-07-04", category: "Income Tax" },
  { id: "d3", name: "GST_Notice_2026_01.pdf", size: "2.1 MB", type: "PDF", uploadedBy: "Priya Nair", date: "2026-07-04", category: "GST" },
  { id: "d4", name: "Form_26AS_FY25.xlsx", size: "450 KB", type: "Excel", uploadedBy: "System", date: "2026-07-01", category: "Tax Credits" }
];

const DEFAULT_SERVICES = [
  { id: "s1", title: "GST Registration", category: "GST", description: "Get your Goods and Services Tax registration hassle-free under 3 working days.", price: "₹1,499", timeline: "3 Days", popularity: "High" },
  { id: "s2", title: "GST Return Filing", category: "GST", description: "Regular filing of GSTR-1, GSTR-3B, and GSTR-9 annual returns for businesses.", price: "₹999/month", timeline: "Monthly", popularity: "High" },
  { id: "s3", title: "Income Tax Return (ITR)", category: "Income Tax", description: "Tax filing for individuals, salaried employees, freelancers, and businesses.", price: "₹1,199 onwards", timeline: "5 Days", popularity: "High" },
  { id: "s4", title: "Company Incorporation", category: "Business Setup", description: "Private Limited, LLP, Partnership, or Proprietorship firm setup from scratch.", price: "₹6,499", timeline: "10 Days", popularity: "Medium" },
  { id: "s5", title: "TDS / TCS Filing", category: "Income Tax", description: "Quarterly return filing for withholding taxes (Form 24Q, 26Q, 27Q) with zero errors.", price: "₹1,999/quarter", timeline: "Quarterly", popularity: "Medium" },
  { id: "s6", title: "Accounting & Bookkeeping", category: "Accounting", description: "End-to-end cloud bookkeeping, payroll, and monthly financial statements generation.", price: "₹4,999/month", timeline: "Ongoing", popularity: "Medium" }
];

const DEFAULT_BLOGS = [
  {
    id: "b1",
    title: "Understanding GST Composition Scheme: Rules, Eligibility & Benefits",
    category: "GST",
    summary: "Discover if the composition scheme under GST is beneficial for your small business and how to register for it.",
    content: "The GST Composition Scheme is a simple and easy scheme for small taxpayers under GST. Small taxpayers can get rid of tedious GST formalities and pay GST at a fixed rate of turnover. This scheme can be opted by any taxpayer whose turnover is less than Rs 1.5 Crore. Under the scheme, businesses pay a nominal tax rate (typically 1% for manufacturers/traders, 5% for restaurants, and 6% for other service providers) but are restricted from claiming Input Tax Credit (ITC) or collecting GST from customers. It drastically reduces compliance overhead and simplifies taxation for micro and small enterprises.",
    author: "CA Ramesh Kumar",
    date: "2026-07-03",
    readTime: "5 min read"
  },
  {
    id: "b2",
    title: "New vs. Old Tax Regime: Which One Saves You More Money in FY 2026-27?",
    category: "Income Tax",
    summary: "A detailed comparison of tax slabs, deductions, and exemptions to help you choose the best tax regime.",
    content: "Choosing between the New Tax Regime and the Old Tax Regime remains one of the biggest tax planning questions. The New Regime offers lower tax rates but completely strips away popular deductions like HRA, LTA, Section 80C (PPF, LIC, ELSS), and 80D (health insurance). On the other hand, the Old Regime permits all deductions but has higher tax brackets. For high-income earners with substantial investments, the Old Regime might still offer savings, but for salaried professionals with moderate savings, the New Regime (now standard by default) with its elevated standard deduction of Rs. 75,000 provides unmatched ease and financial liquidity. Use our interactive calculator to check your customized slab savings!",
    author: "CA Sneha Sen",
    date: "2026-07-01",
    readTime: "7 min read"
  },
  {
    id: "b3",
    title: "The Essential Startup Compliance Checklist for Indian Founders",
    category: "Business Setup",
    summary: "From MCA filings to auditor appointments, here are the non-negotiable compliances for your Private Limited company.",
    content: "Failing compliance checks can shut a startup down before it takes off. For a newly incorporated Private Limited Company, key immediate milestones include: 1. Appointment of first Auditor within 30 days. 2. Filing of Commencement of Business (Form INC-20A) within 180 days. 3. Monthly GST return filing (if registered). 4. Quarterly TDS payment and filing. 5. Annual ROC filing (Form MGT-7 and AOC-4). Setting up these systems early with a professional partner ensures seamless audits, hassle-free equity financing, and zero regulatory penalty burdens.",
    author: "CA Ramesh Kumar",
    date: "2026-06-25",
    readTime: "8 min read"
  }
];

export default function App() {
  const [currentTab, setCurrentTab] = useState("home");
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window !== "undefined") {
      return !sessionStorage.getItem("taxshield_loaded_v111");
    }
    return true;
  });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (showLoader) {
      const timer = setTimeout(() => {
        setShowLoader(false);
        sessionStorage.setItem("taxshield_loaded_v111", "true");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showLoader]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Dynamic Synchronized states with full offline-friendly fallback defaults for deployment
  const [enquiries, setEnquiries] = useState<Enquiry[]>(DEFAULT_ENQUIRIES);
  const [appointments, setAppointments] = useState<Appointment[]>(DEFAULT_APPOINTMENTS);
  const [documents, setDocuments] = useState<any[]>(DEFAULT_DOCUMENTS);
  const [services, setServices] = useState<any[]>(DEFAULT_SERVICES);
  const [blogs, setBlogs] = useState<any[]>(DEFAULT_BLOGS);

  // API loading states
  const [loading, setLoading] = useState(true);

  const fetchAllData = async () => {
    try {
      const [resEnq, resAppt, resDocs, resSrv, resBlogs, resSettings] = await Promise.all([
        fetch("/api/enquiries"),
        fetch("/api/appointments"),
        fetch("/api/documents"),
        fetch("/api/services"),
        fetch("/api/blogs"),
        fetch("/api/settings")
      ]);

      if (resEnq.ok) setEnquiries(await resEnq.json());
      if (resAppt.ok) setAppointments(await resAppt.json());
      if (resDocs.ok) setDocuments(await resDocs.json());
      if (resSrv.ok) setServices(await resSrv.json());
      if (resBlogs.ok) setBlogs(await resBlogs.json());
      if (resSettings.ok) setSettings(await resSettings.json());
    } catch (err) {
      console.warn("Express server syncing in local sandbox mode. Fallbacks initialized.", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // API Call helper functions
  const handleUpdateSettings = async (newSettings: SiteSettings) => {
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
      } else {
        setSettings(newSettings);
      }
    } catch (err) {
      setSettings(newSettings);
    }
  };

  const handleAddEnquiry = async (enquiryData: any) => {
    const backupEnq: Enquiry = {
      id: "e_local_" + Date.now(),
      name: enquiryData.name,
      email: enquiryData.email || "",
      phone: enquiryData.phone,
      service: enquiryData.service,
      message: enquiryData.message || "",
      date: new Date().toLocaleDateString(),
      status: "New"
    };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiryData)
      });
      if (res.ok) {
        const data = await res.json();
        setEnquiries(prev => [data.enquiry, ...prev]);
      } else {
        setEnquiries(prev => [backupEnq, ...prev]);
      }
    } catch (err) {
      setEnquiries(prev => [backupEnq, ...prev]);
    }
  };

  const handleAddAppointment = async (apptData: any) => {
    const backupAppt: Appointment = {
      id: "a_local_" + Date.now(),
      name: apptData.name,
      email: apptData.email || "",
      phone: apptData.phone,
      service: apptData.service,
      date: apptData.date,
      time: apptData.time,
      documents: apptData.documents || [],
      status: "Confirmed",
      paidAmount: apptData.paidAmount || 0
    };

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apptData)
      });
      if (res.ok) {
        const data = await res.json();
        setAppointments(prev => [data.appointment, ...prev]);
        // Refetch documents to sync document vault
        const resDocs = await fetch("/api/documents");
        if (resDocs.ok) setDocuments(await resDocs.json());
      } else {
        setAppointments(prev => [backupAppt, ...prev]);
      }
    } catch (err) {
      setAppointments(prev => [backupAppt, ...prev]);
    }
  };

  const handleAddService = async (serviceData: any) => {
    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(serviceData)
      });
      if (res.ok) {
        const data = await res.json();
        setServices(prev => [...prev, data.service]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddBlog = async (blogData: any) => {
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogData)
      });
      if (res.ok) {
        const data = await res.json();
        setBlogs(prev => [data.blog, ...prev]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    setEnquiries(prev => prev.filter(e => e.id !== id));
  };

  const handleDeleteAppointment = async (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    try {
      await fetch(`/api/enquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateAppointmentStatus = async (id: string, status: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    try {
      await fetch(`/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-blue-600/10 selection:text-blue-900 font-sans">
      
      {/* Intro Loader overlay */}
      <AnimatePresence>
        {showLoader && <IntroLoader />}
      </AnimatePresence>

      {/* Dynamic Header Component */}
      <Navigation 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab}
        isAdminMode={isAdminMode} 
        setIsAdminMode={setIsAdminMode} 
        settings={settings}
      />

      {/* Main Content Body */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ 
              opacity: 0, 
              filter: shouldReduceMotion ? "none" : "blur(4px)" 
            }}
            animate={{ 
              opacity: 1, 
              filter: "blur(0px)" 
            }}
            exit={{ 
              opacity: 0, 
              filter: shouldReduceMotion ? "none" : "blur(4px)" 
            }}
            transition={{ 
              duration: shouldReduceMotion ? 0 : 0.35, 
              ease: "easeInOut" 
            }}
          >
            {currentTab === "home" && (
              <HomeView 
                setCurrentTab={setCurrentTab} 
                settings={settings}
                onAddEnquiry={handleAddEnquiry}
              />
            )}
            {currentTab === "calculators" && <CalculatorsView />}
            {currentTab === "compliance" && <ComplianceView />}
            {currentTab === "booking" && (
              <BookingView 
                settings={settings} 
                onAddAppointment={handleAddAppointment}
              />
            )}
            {currentTab === "contact" && (
              <ContactView onAddEnquiry={handleAddEnquiry} />
            )}

            {/* Brand Center & Living Assets */}
            {currentTab === "branding" && <BrandCenterView />}

            {/* Custom Interactive Error Previews */}
            {currentTab === "403" && <Error403View setCurrentTab={setCurrentTab} />}
            {currentTab === "404" && <Error404View setCurrentTab={setCurrentTab} />}
            {currentTab === "500" && <Error500View setCurrentTab={setCurrentTab} />}

            {/* Policies tabs */}
            {currentTab === "privacy" && <PrivacyPolicyView />}
            {currentTab === "terms" && <TermsView />}
            {currentTab === "refund" && <RefundView />}
            {currentTab === "cookies" && <CookiesView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Master Footer */}
      <Footer setCurrentTab={setCurrentTab} settings={settings} />



      {/* Back to Top Floating Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: shouldReduceMotion ? 0 : 15 }}
            whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 bg-brand-gradient text-white p-3 rounded-full shadow-lg cursor-pointer hover:shadow-xl transition-all border border-white/20"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
