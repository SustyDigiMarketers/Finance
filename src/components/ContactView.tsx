import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  ShieldAlert, 
  Info,
  ExternalLink,
  ChevronRight
} from "lucide-react";

interface ContactViewProps {
  onAddEnquiry: (enquiry: any) => Promise<void>;
}

export default function ContactView({ onAddEnquiry }: ContactViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("GST Registration");
  const [message, setMessage] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  // Statuses
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const offices = [
    { city: "New Delhi (HQ)", address: "405, Eros Corporate Towers, Nehru Place, New Delhi - 110019", phone: "+91 99999 55555" },
    { city: "Bengaluru", address: "91springboard, 80 Feet Rd, Koramangala, Bengaluru - 560095", phone: "+91 88888 44444" },
    { city: "Mumbai", address: "The Capital, G Block BKC, Bandra East, Mumbai - 400051", phone: "+91 77777 33333" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;

    setIsSubmitting(true);
    try {
      await onAddEnquiry({
        name,
        email,
        phone,
        service: isUrgent ? `URGENT: ${service}` : service,
        message,
      });

      setSubmitSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setIsUrgent(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">Get In Touch</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">Connect With Our Corporate Offices</h2>
          <p className="text-slate-500 text-sm">
            Have a question, notice, or filing deadline looming? Contact our support staff or submit an enquiry lead below for immediate response.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left panel: Info & Office details (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick channels */}
            <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4 shadow-sm">
              <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-2 font-display">
                Immediate Channels
              </h3>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0 text-[#d62976] shadow-inner">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">Call Support Desk</span>
                  <a href="tel:+919999955555" className="block text-slate-900 font-bold text-sm hover:underline mt-0.5 font-display">
                    +91 99999 55555
                  </a>
                  <span className="block text-[10px] text-slate-500 font-semibold">Mon - Sat: 9:30 AM - 6:30 PM IST</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center shrink-0 text-[#962fbf] shadow-inner">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">Authorized Email</span>
                  <a href="mailto:sustydigimarketers@gmail.com" className="block text-slate-900 font-bold text-sm hover:underline mt-0.5 font-display">
                    sustydigimarketers@gmail.com
                  </a>
                  <span className="block text-[10px] text-slate-500 font-semibold">Guaranteed response within 4 hours.</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0 text-[#fa7e1e] shadow-inner">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">WhatsApp Chat desk</span>
                  <a 
                    href="https://wa.me/919999955555?text=Hi%20TaxShield%20Advisors%2C%20I%20need%20assistance%20with%20company%2520compliance." 
                    target="_blank" 
                    rel="noreferrer"
                    className="block text-[#fa7e1e] font-bold text-sm hover:underline mt-0.5 flex items-center gap-1.5 font-display"
                  >
                    Chat on WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="block text-[10px] text-slate-500 font-semibold">Direct automated routing to senior CA.</span>
                </div>
              </div>
            </div>

            {/* Office Locations */}
            <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4 shadow-sm">
              <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-2 font-display">
                Registered Offices
              </h3>
              <div className="space-y-4">
                {offices.map((off, i) => (
                  <div key={i} className="flex gap-3 text-xs leading-normal">
                    <MapPin className="w-4 h-4 text-[#d62976] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-slate-900 font-display">{off.city}</span>
                      <span className="block text-slate-500 text-[11px] mt-0.5 font-semibold">{off.address}</span>
                      <span className="block text-purple-600 text-[11px] font-mono mt-0.5 font-bold">{off.phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel: Custom Callback Lead Form (7 columns) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-slate-900 font-extrabold text-lg font-display">Send An Enquiry / Request Callback</h3>
            <p className="text-slate-500 text-xs mt-1 mb-6">
              Enter your corporate contact parameters below. An onboarding consultant will follow up to outline quotes.
            </p>

            {submitSuccess ? (
              <div className="p-6 bg-rose-50/50 border border-rose-100 rounded-2xl text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-[#d62976] mx-auto" />
                <h4 className="text-slate-950 font-bold text-base font-display">Enquiry Logged Successfully</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Your callback parameters have been safely synchronized to the corporate CRM ledger. An expert will reach out to you within the specified hour.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer mt-2 border border-slate-200"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Company / Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Adani Group"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Mobile Contact Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98888 12345"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. tax@adani.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Service Required</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white transition-all"
                    >
                      <option value="GST Registration">GST Registration</option>
                      <option value="GST Return Filing">GST Return Filing & Recs</option>
                      <option value="Income Tax / TDS">Income Tax & TDS filing</option>
                      <option value="Company Incorporation">Company Incorporation</option>
                      <option value="Virtual CFO retainer">Virtual CFO retainer</option>
                    </select>
                  </div>
                </div>

                {/* Urgent support check (Enrich lead state) */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between cursor-pointer shadow-inner" onClick={() => setIsUrgent(!isUrgent)}>
                  <div className="flex gap-2.5 items-start text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-[#d62976] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-slate-900 font-display">This is a Critical filing emergency?</span>
                      <span className="block text-[10px] text-slate-400 leading-tight font-semibold">Requests callback within 2 hours from a senior partner.</span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isUrgent}
                    onChange={(e) => setIsUrgent(e.target.checked)}
                    className="w-4 h-4 accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Compliance Details / Notice Summary (Optional)</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly share any specific query, financial year, or HSN code issues you face..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white placeholder-slate-400 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-gradient hover:opacity-95 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-3.5 rounded-xl text-xs transition-all cursor-pointer shadow-sm uppercase tracking-wider text-[10px]"
                >
                  {isSubmitting ? "Syncing Enquiry Ledger..." : "Register Enquiry & Request Callback"}
                </button>

              </form>
            )}

            <div className="border-t border-slate-100 mt-5 pt-3 flex items-start gap-2.5 text-[10px] text-slate-400 font-mono font-semibold">
              <Info className="w-4 h-4 text-[#d62976] shrink-0 mt-0.5" />
              <span>
                By submitting this form, you consent to receive legal compliance alerts, WhatsApp invoice confirmations, and billing communications from TaxShield Advisors. No spam guarantee.
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
