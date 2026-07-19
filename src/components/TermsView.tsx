import React from "react";

export default function TermsView() {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Service Conditions</span>
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">Terms of Service</h2>
        <p className="text-slate-500 text-xs font-bold">Last Updated: July 4, 2026</p>

        <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 text-xs leading-relaxed shadow-sm">
          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">1. Terms of Engagement</h3>
            <p className="text-slate-600 font-medium">
              By scheduling a consultation, requesting statutory filing services, or using our interactive tax tools, you agree to abide by these Terms of Service. All consultations represent advisory recommendations; final corporate filing declarations remain the statutory responsibility of the company directors or sole proprietors.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">2. Document Integrity</h3>
            <p className="text-slate-600 font-medium">
              Clients are legally obligated to furnish authentic, unaltered purchase and sales bills, GST invoices, and banking statements. TaxShield Advisors bears no liability for notice penalties or regulatory prosecutions arising from falsified financial statements or hidden revenue streams provided by the client.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">3. Direct Representation & Late Filings</h3>
            <p className="text-slate-600 font-medium">
              While we make best-effort endeavors to secure prompt GST, ITR, or TDS filing before designated portal deadlines, timely document submission remains a prerequisite. We do not assume financial liability for delay penalties if tax papers are supplied less than 48 hours before official government deadlines.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">4. Jurisdictional Authority</h3>
            <p className="text-slate-600 font-medium">
              These conditions shall be interpreted under the laws of the Republic of India. Any litigation, disputes, or arbitrations shall reside within the exclusive jurisdiction of the court benches of New Delhi, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
