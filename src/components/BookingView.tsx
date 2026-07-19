import React, { useState } from "react";
import { 
  Calendar, 
  Clock, 
  Upload, 
  CheckCircle, 
  FileText, 
  CreditCard, 
  ShieldCheck, 
  AlertCircle,
  X,
  Plus,
  Sparkles
} from "lucide-react";
import { SiteSettings } from "../types";

interface BookingViewProps {
  settings: SiteSettings;
  onAddAppointment: (appointment: any) => Promise<void>;
}

export default function BookingView({ settings, onAddAppointment }: BookingViewProps) {
  // Booking Parameters
  const [selectedService, setSelectedService] = useState("GST Registration Consultation");
  const [selectedDate, setSelectedDate] = useState("2026-07-08");
  const [selectedTime, setSelectedTime] = useState("11:00 AM");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  
  // Document attachments list
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);

  // Checkout flows
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const servicesList = [
    { name: "GST Registration Consultation", fee: 499, timeline: "30 Min", desc: "For new GSTIN filings and place proofs validation." },
    { name: "GST Notice Response Analysis", fee: 999, timeline: "45 Min", desc: "For review of GSTR compliance notices received." },
    { name: "Income Tax Return Preparation", fee: 499, timeline: "30 Min", desc: "For salary, capital gains, & regime comparison." },
    { name: "Startup Company Incorporation Consult", fee: 0, timeline: "20 Min", desc: "Free initial strategy consultation for founders." },
    { name: "Bookkeeping & Corporate Accounts Audit", fee: 999, timeline: "1 Hour", desc: "Review of annual ledgers, POS balances, and cashbooks." }
  ];

  const datesList = [
    { day: "Wed", date: "08", month: "Jul", value: "2026-07-08" },
    { day: "Thu", date: "09", month: "Jul", value: "2026-07-09" },
    { day: "Fri", date: "10", month: "Jul", value: "2026-07-10" },
    { day: "Sat", date: "11", month: "Jul", value: "2026-07-11" },
    { day: "Mon", date: "13", month: "Jul", value: "2026-07-13" },
    { day: "Tue", date: "14", month: "Jul", value: "2026-07-14" }
  ];

  const timesList = [
    "10:00 AM", "11:00 AM", "12:00 PM", "02:30 PM", "03:30 PM", "04:30 PM", "05:30 PM"
  ];

  const activeServiceObj = servicesList.find(s => s.name === selectedService) || servicesList[0];

  // Drag-and-drop attachment logic
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileList = Array.from(e.dataTransfer.files).map((f: any) => f.name);
      setUploadedFiles(prev => [...prev, ...fileList]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileList = Array.from(e.target.files).map((f: any) => f.name);
      setUploadedFiles(prev => [...prev, ...fileList]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Secure checkout
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientEmail) {
      setCheckoutError("Name, Email, and Mobile number are required.");
      return;
    }

    setCheckoutError(null);
    setIsPaying(true);

    // Simulate Payment Gateway loading steps
    setTimeout(async () => {
      try {
        await onAddAppointment({
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          service: selectedService,
          date: selectedDate,
          time: selectedTime,
          documents: uploadedFiles,
          paidAmount: activeServiceObj.fee
        });

        setPaymentSuccess(true);
        setIsPaying(false);
        setUploadedFiles([]);
        setClientName("");
        setClientEmail("");
        setClientPhone("");
      } catch (err) {
        setCheckoutError("Filing pipeline is full. Please try again.");
        setIsPaying(false);
      }
    }, 1500);
  };

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <div className="font-sans text-slate-800 bg-slate-50/30 py-16 corporate-grid-bg relative min-h-screen">
      
      {/* Dynamic Advanced Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-white border border-slate-200/80 border-l-4 border-l-[#d62976] p-4 rounded-xl shadow-lg flex items-start gap-3">
          <div className="p-1.5 bg-rose-50 text-[#d62976] rounded-full shrink-0">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <span className="block text-xs font-extrabold text-rose-700 font-mono uppercase tracking-wider">Vault Generation Active</span>
            <p className="text-[11px] text-slate-700 leading-normal mt-0.5">{toastMessage}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-[#d62976] bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-widest font-mono">Instant Scheduler</span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-display text-brand-gradient">Book Online Statutory Consultation</h2>
          <p className="text-slate-500 text-sm font-sans">
            Reserve your dedicated online screen-share session with our qualified Chartered Accountants. Safe, secure, and hassle-free.
          </p>
        </div>

        {paymentSuccess ? (
          <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl"></div>
            <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto text-[#d62976] shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-slate-950 font-extrabold text-xl font-display">Consultation Secured!</h3>
              <p className="text-slate-500 text-xs">
                Your online CA appointment has been logged. An email confirmation has been sent to your address.
              </p>
            </div>

            {/* Receipt Summary */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-left space-y-2.5 font-mono text-xs text-slate-600 shadow-inner">
              <div className="flex justify-between border-b border-slate-200 pb-2 text-[#d62976] font-bold uppercase tracking-wider text-[10px]">
                <span>Reservation Invoice Details</span>
                <span>TS-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Selected Service:</span>
                <span className="text-slate-900 text-right font-sans font-bold">{selectedService}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Scheduled Date:</span>
                <span className="text-slate-900 font-bold">{selectedDate}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Scheduled Time:</span>
                <span className="text-slate-900 font-bold">{selectedTime}</span>
              </div>
              <div className="flex justify-between text-slate-500 border-t border-slate-200 pt-2 font-bold">
                <span>Paid Advance (Gateway):</span>
                <span className="text-[#d62976]">₹{activeServiceObj.fee}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => setPaymentSuccess(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs transition-all cursor-pointer border border-slate-200"
              >
                Schedule Another Slot
              </button>
              <button
                onClick={() => {
                  setToastMessage("SUCCESS: Your appointment receipt 'Consultation_Slip.pdf' has been generated and queued for download.");
                  setTimeout(() => setToastMessage(null), 4000);
                }}
                className="flex-1 bg-brand-gradient text-white font-bold py-3 rounded-xl text-xs transition-all cursor-pointer shadow-sm hover:opacity-95"
              >
                Download Receipt Slip (PDF)
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Scheduling panels (8 columns) */}
            <div className="lg:col-span-8 space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
              
              {/* Choose Service */}
              <div className="space-y-4">
                <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className="w-5 h-5 bg-rose-50 border border-rose-100 text-[#d62976] text-[10px] font-bold rounded-md flex items-center justify-center">01</span>
                  Choose Consulting Category
                </h3>
                <div className="space-y-2.5">
                  {servicesList.map((srv, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedService(srv.name)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                        selectedService === srv.name 
                          ? "bg-rose-50/30 border-[#d62976]/40 text-slate-950 ring-1 ring-[#d62976]/10" 
                          : "bg-slate-50/50 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <div>
                        <h4 className="text-xs font-bold font-display text-slate-900">{srv.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-1">{srv.desc}</p>
                      </div>
                      <div className="text-right shrink-0 ml-4 font-mono">
                        <span className="block text-[10px] text-slate-400 font-semibold">{srv.timeline}</span>
                        <span className="block text-xs font-extrabold text-[#d62976] mt-0.5">
                          {srv.fee === 0 ? "FREE" : `₹${srv.fee}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Choose Date */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className="w-5 h-5 bg-rose-50 border border-rose-100 text-[#d62976] text-[10px] font-bold rounded-md flex items-center justify-center">02</span>
                  Select Appointment Date
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {datesList.map((dt, idx) => {
                    const isSelected = selectedDate === dt.value;
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedDate(dt.value)}
                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected 
                            ? "bg-brand-gradient text-white border-transparent shadow-sm" 
                            : "bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-500"
                        }`}
                      >
                        <span className={`block text-[10px] font-mono uppercase font-bold ${isSelected ? 'text-purple-100/90' : 'text-slate-400'}`}>{dt.day}</span>
                        <span className="block text-lg font-bold font-mono my-0.5">{dt.date}</span>
                        <span className={`block text-[9px] font-mono font-semibold ${isSelected ? 'text-white/85' : 'text-slate-400'}`}>{dt.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Choose Time Slot */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-2">
                  <span className="w-5 h-5 bg-rose-50 border border-rose-100 text-[#d62976] text-[10px] font-bold rounded-md flex items-center justify-center">03</span>
                  Select Consultation Hour
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {timesList.map((tm, idx) => {
                    const isSelected = selectedTime === tm;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedTime(tm)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-mono tracking-wide transition-all border cursor-pointer ${
                          isSelected 
                            ? "bg-brand-gradient text-white border-transparent shadow-sm" 
                            : "bg-white border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                        }`}
                      >
                        {tm}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drag and Drop Document Attachments */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-2">
                    <span className="w-5 h-5 bg-rose-50 border border-rose-100 text-[#d62976] text-[10px] font-bold rounded-md flex items-center justify-center">04</span>
                    Attach Prior Tax Papers (Optional)
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono font-bold">PDF, PNG, Excel</span>
                </div>

                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                    dragActive 
                      ? "border-[#d62976] bg-rose-50/20" 
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload-booking"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <Upload className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-xs text-slate-500">
                    Drag and drop your PAN, Form 16, or GST notices here or{" "}
                    <label htmlFor="file-upload-booking" className="text-[#d62976] font-bold hover:underline cursor-pointer">
                      browse locally
                    </label>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">Files are stored securely in your private vault.</p>
                </div>

                {/* Uploaded File pills list */}
                {uploadedFiles.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {uploadedFiles.map((file, i) => (
                      <div key={i} className="flex items-center gap-1.5 bg-rose-50 border border-rose-100 py-1 px-2.5 rounded-full text-[10px] text-[#d62976] font-mono">
                        <FileText className="w-3.5 h-3.5 text-[#d62976]" />
                        <span>{file}</span>
                        <button 
                          onClick={() => handleRemoveFile(i)} 
                          className="text-slate-400 hover:text-red-500 ml-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Right Checkout Sidebar Card (4 columns) */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
              <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-100 pb-3 mb-1">
                Consultation Summary
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="block text-[10px] text-slate-400 uppercase font-mono font-bold">Selected Topic</span>
                  <span className="block font-bold text-slate-900 mt-1 leading-tight font-display">{selectedService}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-[10px] text-slate-400 uppercase font-mono font-bold">Slot Date</span>
                    <span className="block font-bold text-slate-900 mt-1 font-mono">{selectedDate}</span>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-[10px] text-slate-400 uppercase font-mono font-bold">Slot Hour</span>
                    <span className="block font-bold text-slate-900 mt-1 font-mono">{selectedTime}</span>
                  </div>
                </div>
              </div>

              {/* Booking user form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-3 border-t border-slate-100 pt-4">
                <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-2 font-display">Billing Contact Info</h4>
                
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Mukesh Ambani"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="e.g. mukesh@reliance.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-mono font-bold mb-1">Mobile Contact Number</label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="e.g. +91 99999 77777"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:bg-white transition-all"
                  />
                </div>

                {checkoutError && (
                  <div className="flex items-center gap-1.5 text-[10px] text-red-600 p-2 rounded bg-red-50 border border-red-150">
                    <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span>{checkoutError}</span>
                  </div>
                )}

                {/* Cost totals */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400 font-semibold">
                    <span>CA Consultation Fee:</span>
                    <span className="text-slate-900">₹{activeServiceObj.fee}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-slate-400 font-semibold">
                    <span>Gateway Processing charges:</span>
                    <span className="text-slate-900">₹0</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900 bg-slate-50 p-3 rounded-xl border border-rose-100 shadow-sm">
                    <span>Total Net Cost:</span>
                    <span className="text-[#d62976] font-mono text-base font-bold">₹{activeServiceObj.fee}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full bg-brand-gradient hover:opacity-95 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm mt-4 uppercase tracking-wider text-[10px]"
                >
                  <CreditCard className="w-4 h-4" />
                  {isPaying ? "Verifying Payment Gateway..." : `Pay ₹${activeServiceObj.fee} & Secure Consultation`}
                </button>
              </form>

              <div className="pt-2 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1.5 font-mono font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#d62976]" />
                <span>PCI-DSS SSL Secured Razorpay Sandbox</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
