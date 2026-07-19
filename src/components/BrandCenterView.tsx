import React, { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { Copy, Check, Download, Shield, Eye, FileText, Layout, Info } from "lucide-react";

interface ColorSwatchProps {
  name: string;
  hex: string;
  desc: string;
}

function ColorSwatch({ name, hex, desc }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);

  const copyColor = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between hover:shadow-sm transition-all duration-200">
      <div>
        <div className="w-full h-16 rounded-lg mb-3 shadow-inner" style={{ backgroundColor: hex }} />
        <h4 className="font-extrabold text-sm text-slate-800 font-display">{name}</h4>
        <p className="text-[11px] text-slate-400 font-mono font-bold uppercase mt-0.5">{hex}</p>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">{desc}</p>
      </div>
      <button
        onClick={copyColor}
        className="mt-4 w-full flex items-center justify-center gap-1.5 py-1.5 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/50 rounded-lg text-[10px] font-bold text-slate-600 uppercase font-mono tracking-wider transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3 h-3 text-emerald-500" /> Copied!
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" /> Copy HEX
          </>
        )}
      </button>
    </div>
  );
}

export default function BrandCenterView() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"logo" | "colors" | "typography" | "icons">("logo");
  const [copiedLogoSvg, setCopiedLogoSvg] = useState(false);

  const logoSvgCode = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#d62976" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
</svg>`;

  const copyLogoSvg = () => {
    navigator.clipboard.writeText(logoSvgCode);
    setCopiedLogoSvg(true);
    setTimeout(() => setCopiedLogoSvg(false), 2000);
  };

  const handleDownloadLogoSvg = () => {
    const blob = new Blob([logoSvgCode], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "taxshield-brand-logo.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold text-[#d62976] uppercase tracking-widest font-mono">Living Assets Portal</span>
          <h1 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight sm:text-5xl mt-2">
            TaxShield Brand Guidelines & Asset Package
          </h1>
          <p className="mt-4 text-slate-500 text-sm sm:text-base leading-relaxed">
            Welcome to the digital brand repository. This suite provides download-ready vectors, dynamic color palettes, typesetting formulas, and asset directions, securing complete styling alignment for corporate publications.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 mb-8">
          {[
            { id: "logo", label: "Logo Package", icon: Shield },
            { id: "colors", label: "Color Palette", icon: Eye },
            { id: "typography", label: "Typography Guide", icon: FileText },
            { id: "icons", label: "Icon Usage Blueprints", icon: Layout }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                <IconComp className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Workspace */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            transition={{ duration: 0.2 }}
            className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 sm:p-10"
          >
            {activeTab === "logo" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
                  <div className="w-32 h-32 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-brand-gradient/5" />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="url(#brandGradient)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-20 h-20 drop-shadow-md relative z-10"
                    >
                      <defs>
                        <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#833ab4" />
                          <stop offset="50%" stopColor="#fd1d1d" />
                          <stop offset="100%" stopColor="#fcb045" />
                        </linearGradient>
                      </defs>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-black text-xl text-slate-800 font-display">TaxShield Shield Symbol</h3>
                  <p className="text-xs text-slate-400 font-mono font-bold mt-1 uppercase tracking-wider">Primary Brandmark (Vector SVG)</p>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 font-display tracking-tight">The Shield Logo Concept</h3>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                      Our shield represents absolute regulatory defense, compliance audit preparedness, and security of corporate wealth. Combined with clean contemporary lines, the emblem scales cleanly from favicons to large scale displays.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white border border-slate-200 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-2">SVG Code Integration</span>
                      <button
                        onClick={copyLogoSvg}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
                      >
                        {copiedLogoSvg ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        {copiedLogoSvg ? "Copied SVG XML!" : "Copy SVG Source"}
                      </button>
                    </div>

                    <div className="bg-white border border-slate-200 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-2">Download Package</span>
                      <button
                        onClick={handleDownloadLogoSvg}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-brand-gradient hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all"
                      >
                        <Download className="w-4 h-4" />
                        Download Shield Vector
                      </button>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 border border-amber-200/50 rounded-xl p-4 flex gap-3 text-amber-800 text-xs leading-relaxed">
                    <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold mb-1">Logo Usage Safety Zone</p>
                      Keep at least 24px of clear workspace around the symbol. Do not distort, rotate skewly, or recolor outside specified palettes.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "colors" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-display tracking-tight">Dynamic Corporate Palettes</h3>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    Our palette centers high-status jewel tones paired with clean modern off-whites, driving professional contrast and instant focus.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <ColorSwatch
                    name="Brand Primary (Fuchsia Rose)"
                    hex="#d62976"
                    desc="Used for primary buttons, prominent markers, and critical action triggers."
                  />
                  <ColorSwatch
                    name="Warm Accent (Coral Orange)"
                    hex="#fd1d1d"
                    desc="Used inside brand gradients and minor warning compliance states."
                  />
                  <ColorSwatch
                    name="High-Contrast Slate"
                    hex="#0f172a"
                    desc="Our core dark base for readable body, bold headings, and structural layouts."
                  />
                  <ColorSwatch
                    name="Ambient Off-White"
                    hex="#f8fafc"
                    desc="Used for clean page backgrounds, subtle container panels, and soft separators."
                  />
                </div>
              </div>
            )}

            {activeTab === "typography" && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-display tracking-tight">Typography Hierarchy Formulas</h3>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    Designed using a hybrid sans and serif system to maintain professional gravity combined with modern clean tracking.
                  </p>
                </div>

                <div className="space-y-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-xl">
                  {/* Pair 1 */}
                  <div className="border-b border-slate-100 pb-6">
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block mb-3">Display Header Pair (Inter & Space Grotesk)</span>
                    <h2 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
                      Statutory Audit and Corporate Filings
                    </h2>
                    <p className="text-xs text-slate-400 font-mono mt-2 uppercase tracking-wide">
                      Font: Inter Bold / Space Grotesk (32px, tracking-tight, slate-900)
                    </p>
                  </div>

                  {/* Pair 2 */}
                  <div className="border-b border-slate-100 pb-6">
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block mb-3">Body Text Configuration</span>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Statutory auditing ensures the complete safety and integrity of public-listed companies, matching international tax preparation standards with precise GST reporting systems.
                    </p>
                    <p className="text-xs text-slate-400 font-mono mt-2 uppercase tracking-wide">
                      Font: Inter Light-Medium (14px, leading-relaxed, slate-500)
                    </p>
                  </div>

                  {/* Pair 3 */}
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block mb-3">Technical Data / Code Markers</span>
                    <span className="text-xs font-mono font-bold text-[#d62976] bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-md">
                      GSTIN: 07AAAAA1111A1Z1 - ACTIVE
                    </span>
                    <p className="text-xs text-slate-400 font-mono mt-3 uppercase tracking-wide">
                      Font: JetBrains Mono (12px, tracking-normal, rose-500)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "icons" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-display tracking-tight">Unified Icon System</h3>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    We use exclusively Lucide-react vectors to prevent sizing bloat, ensuring crisp rendering down to ultra-low resolutions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-2.5 bg-rose-50 rounded-xl text-[#d62976]">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Shield / Security</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Used for statutory compliance, audits, and asset shields.</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-2.5 bg-rose-50 rounded-xl text-[#d62976]">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">FileText / Report</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Used for GSTR returns, audit declarations, and filing checklists.</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-2.5 bg-rose-50 rounded-xl text-[#d62976]">
                      <Layout className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Layout / Dashboard</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">Used for portal, vault boards, and active tracking structures.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
