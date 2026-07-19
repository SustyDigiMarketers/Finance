import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldAlert, AlertTriangle, LifeBuoy, ArrowLeft, Send } from "lucide-react";

interface ErrorViewProps {
  setCurrentTab: (tab: string) => void;
}

export function Error403View({ setCurrentTab }: ErrorViewProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto text-[#d62976]">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-[#d62976] bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full uppercase">
            Error Code 403
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight sm:text-4xl mt-3">
            Filing Access Restricted
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2">
            The resource you are attempting to view contains confidential statutory CA archives. Secure authentication keys or credentials are required to enter this subfolder.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={() => setCurrentTab("home")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Home
          </button>
          <button
            onClick={() => setCurrentTab("contact")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#d62976]" /> Contact Advisor
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function Error404View({ setCurrentTab }: ErrorViewProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto text-slate-500">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full uppercase">
            Error Code 404
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight sm:text-4xl mt-3">
            Filing Document Not Found
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2">
            The regulatory guideline, corporate calculator, or dynamic form link you are trying to visit does not exist or has been archived during tax season updates.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={() => setCurrentTab("home")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Home
          </button>
          <button
            onClick={() => setCurrentTab("contact")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <LifeBuoy className="w-4 h-4 text-[#d62976]" /> Help Desk
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function Error500View({ setCurrentTab }: ErrorViewProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto text-rose-500">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-rose-500 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full uppercase">
            Error Code 500
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight sm:text-4xl mt-3">
            Internal Calculator Timeout
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2">
            The mathematical tax optimization matrices took longer than expected to resolve. Our automated monitoring framework is actively debugging the issue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={() => setCurrentTab("home")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Home
          </button>
          <button
            onClick={() => setCurrentTab("contact")}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <LifeBuoy className="w-4 h-4 text-[#d62976]" /> Contact Support
          </button>
        </div>
      </motion.div>
    </div>
  );
}
