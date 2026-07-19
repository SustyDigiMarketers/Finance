import React, { useState } from "react";
import { 
  Calendar, 
  CheckSquare, 
  Download, 
  Filter, 
  Info, 
  HelpCircle, 
  ArrowRight,
  ChevronRight,
  Clock,
  CheckCircle2,
  FileCheck2,
  Lock,
  Sparkles
} from "lucide-react";
import { COMPLIANCE_DEADLINES, STARTUP_STEPS } from "../data";

export default function ComplianceView() {
  const [calFilter, setCalFilter] = useState("ALL");
  const [steps, setSteps] = useState(STARTUP_STEPS);
  const [downloadProgress, setDownloadProgress] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter deadlines
  const filteredDeadlines = COMPLIANCE_DEADLINES.filter(
    (d) => calFilter === "ALL" || d.category === calFilter
  );

  // Toggle startup guide step
  const handleToggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === "Done" ? "Pending" : "Done" } : s
      )
    );
  };

  // Calculate completed percentage
  const doneSteps = steps.filter((s) => s.status === "Done").length;
  const progressPercent = Math.round((doneSteps / steps.length) * 100);

  // Simulate file download
  const handleDownload = (filename: string) => {
    setDownloadProgress(filename);
    setTimeout(() => {
      setDownloadProgress(null);
      setToastMessage(`SUCCESS: "${filename}" has been generated and compiled into your secure client vault.`);
      setTimeout(() => {
        setToastMessage(null);
      }, 4000);
    }, 1200);
  };

  const downloads = [
    { name: "Ultimate FY 2026-27 Tax Calendar (PDF)", size: "2.4 MB", type: "PDF Document" },
    { name: "Standard GST Rate Chart - HSN Code Finder", size: "1.2 MB", type: "PDF Document" },
    { name: "B2B Professional Excel Invoice Format", size: "450 KB", type: "Excel Template" },
    { name: "ICAI Approved Corporate Balance Sheet Format", size: "680 KB", type: "Excel Template" },
    { name: "Salary Slip & Payslip Calculation Template", size: "320 KB", type: "Excel Template" }
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50/30 py-16 corporate-grid-bg relative min-h-screen">
      
      {/* Dynamic Advanced Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-white border border-slate-200/80 border-l-4 border-l-[#d62976] p-4 rounded-xl shadow-lg flex items-start gap-3">
          <div className="p-1.5 bg-rose-50 text-[#d62976] rounded-full shrink-0">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <span className="block text-xs font-extrabold text-purple-700 font-mono uppercase tracking-wider">Vault Generation Active</span>
            <p className="text-[11px] text-slate-700 leading-normal mt-0.5">{toastMessage}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* SECTION 1: COMPLIANCE CALENDAR */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200/60 pb-5">
            <div>
              <span className="text-xs font-bold text-[#d62976] bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-widest font-mono">Stay Compliant</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 font-display text-brand-gradient">Upcoming Corporate Tax Calendar</h2>
              <p className="text-slate-500 text-xs">Review statutory deadlines and avoid harsh delay interest or late fee charges.</p>
            </div>
 
            {/* Calendar filters */}
            <div className="flex flex-wrap gap-2">
              {["ALL", "GST", "Income Tax", "ROC"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCalFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide border cursor-pointer transition-all ${
                    calFilter === cat
                      ? "bg-brand-gradient text-white border-transparent shadow-sm"
                      : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {cat === "ALL" ? "All Sectors" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Deadlines list grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeadlines.map((dl) => (
              <div 
                key={dl.id} 
                className={`bg-white border rounded-xl p-5 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
                  dl.status === "Critical" ? "border-rose-400 ring-2 ring-rose-500/5 shadow-rose-50" : "border-slate-200 hover:border-purple-300"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                      dl.category === "GST" ? "bg-rose-50 text-[#d62976] border-rose-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"
                    }`}>
                      {dl.category}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                      dl.status === "Critical" ? "bg-rose-50 text-rose-600 border-rose-150 animate-pulse" : "bg-slate-50 text-slate-500 border-slate-150"
                    }`}>
                      {dl.status}
                    </span>
                  </div>
                  <h4 className="text-slate-950 text-sm font-extrabold font-display mt-1">{dl.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{dl.description}</p>
                </div>

                {/* Deadlines and late fee note */}
                <div className="mt-5 pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-mono font-semibold">Filing Due:</span>
                    <span className={`font-extrabold font-mono px-2.5 py-0.5 rounded-full border ${
                      dl.status === "Critical" ? "text-rose-600 bg-rose-50 border-rose-100" : "text-[#962fbf] bg-purple-50 border-purple-100"
                    }`}>
                      {dl.deadline}
                    </span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl text-[10px] text-slate-500 flex items-start gap-1.5 leading-normal border border-slate-150">
                    <Info className="w-3.5 h-3.5 text-[#d62976] shrink-0 mt-0.5" />
                    <span>
                      {dl.category === "GST" 
                        ? "Late Fee: ₹50/day. Interest: 18% p.a. on unpaid tax balance."
                        : "Late Fee: Up to ₹5,000 under Sec 234F + monthly penal interest."}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: BUSINESS STARTUP STEP-BY-STEP CHECKLIST */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white border border-slate-200/80 p-6 sm:p-10 rounded-xl relative shadow-sm overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"></div>
          
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold text-[#962fbf] uppercase tracking-widest font-mono">Founders Playbook</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display text-brand-gradient">
              Business Startup Incorporation Guide
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Are you planning to incorporate a Private Limited or LLP? Track your registration milestones with our step-by-step statutory playbook. Toggle tasks below to gauge your launch preparedness.
            </p>

            {/* Launch Progress Meter */}
            <div className="bg-slate-50/80 p-5 rounded-xl border border-slate-150 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Launch Preparedness:</span>
                <span className="text-[#d62976] font-extrabold font-mono">{progressPercent}% Ready</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden border border-slate-200">
                <div 
                  className="bg-brand-gradient h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 font-mono text-center font-bold">
                {doneSteps} of {steps.length} Milestones Completed
              </p>
            </div>
          </div>

          {/* Interactive Steps checklists */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-150 p-4 sm:p-6 rounded-2xl space-y-3 shadow-inner">
            {steps.map((st) => {
              const isDone = st.status === "Done";
              return (
                <div 
                  key={st.id} 
                  onClick={() => handleToggleStep(st.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isDone 
                      ? "bg-rose-50/20 border-[#d62976]/30 text-slate-800 shadow-sm" 
                      : "bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:shadow-sm"
                  }`}
                >
                  <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-all ${
                    isDone ? "bg-brand-gradient border-transparent text-white scale-110" : "bg-white border-slate-200"
                  }`}>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-white font-bold" />}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold font-display ${isDone ? 'text-purple-700 line-through' : 'text-slate-950'}`}>{st.step}</h4>
                    <p className="text-[11px] text-slate-500 leading-normal mt-1">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: FREE DOWNLOADS RESOURCE CENTRE */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">Resource Vault</span>
            <h3 className="text-2xl font-bold text-slate-900 font-display text-brand-gradient">Download Free Statutory Templates</h3>
            <p className="text-slate-500 text-xs">Standard templates and checklists vetted by corporate accounting auditors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {downloads.map((dl, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-200 hover:border-purple-300 hover:ring-1 hover:ring-purple-300/10 rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-1">
                  <h4 className="text-slate-950 text-xs font-bold leading-snug font-display">{dl.name}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono font-semibold">
                    <span>{dl.type}</span>
                    <span>•</span>
                    <span>{dl.size}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload(dl.name)}
                  disabled={downloadProgress === dl.name}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#d62976] p-3 rounded-xl transition-all disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer shadow-sm hover:scale-105"
                >
                  {downloadProgress === dl.name ? (
                    <div className="w-4 h-4 border-2 border-[#d62976] border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
