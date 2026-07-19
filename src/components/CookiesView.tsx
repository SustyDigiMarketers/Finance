import React from "react";

export default function CookiesView() {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Tracking Policies</span>
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">Cookies Policy</h2>
        <p className="text-slate-500 text-xs font-bold">Last Updated: July 4, 2026</p>

        <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 text-xs leading-relaxed shadow-sm">
          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">1. Understanding Cookies</h3>
            <p className="text-slate-600 font-medium">
              Cookies are minor alphanumeric strings deposited on your local computer or smartphone storage. We employ cookies strictly to enhance website speed, preserve your interactive calculator inputs (so your New vs Old regime parameters don't disappear on refresh), and monitor sandbox CRM actions.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">2. Strictly Mandated Cookies</h3>
            <p className="text-slate-600 font-medium">
              These tokens are required for core security routing. They include sessions safeguarding your secure file upload vault and tracking your appointment payments. Disabling these cookies will prevent proper checkout execution on our scheduling portals.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">3. Analytics & Optimizations</h3>
            <p className="text-slate-600 font-medium">
              We monitor anonymous browser logs to identify which corporate tax journals have the highest relevance or discover HSN code search patterns, allowing our Chartered Accountants to publish helpful guides.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
