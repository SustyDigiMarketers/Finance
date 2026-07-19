import React from "react";

export default function RefundView() {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Financial Clearance</span>
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">Refund & Cancellation Policy</h2>
        <p className="text-slate-500 text-xs font-bold">Last Updated: July 4, 2026</p>

        <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 text-xs leading-relaxed shadow-sm">
          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">1. Consultation Cancellations</h3>
            <p className="text-slate-600 font-medium">
              Paid booking fees (e.g., ₹499 or ₹999 consultation rates) are fully refundable if cancellations are requested at least 24 hours prior to the scheduled screen-share hour. No refunds can be initiated for no-shows or late cancellation requests submitted inside the 24-hour bracket.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">2. Government Incorporation Fees</h3>
            <p className="text-slate-600 font-medium">
              Professional consultation fees can be partially refunded if the business registration project is terminated prior to filing. However, any government registration charges, stamp duty, DSC generation costs, or ROC portal fees already remitted to authority boards are completely non-refundable.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">3. Dispute Mitigation</h3>
            <p className="text-slate-600 font-medium">
              If a GSTIN, ITR, or LLP application is rejected by the Registrar or tax commissioners due to minor clarifications, we provide comprehensive notice replies and revisions at zero additional costs. Please direct refund claims to support desk logs.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
