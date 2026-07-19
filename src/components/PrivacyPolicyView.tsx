import React from "react";

export default function PrivacyPolicyView() {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono font-bold">Legal Disclosure</span>
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">Privacy Policy</h2>
        <p className="text-slate-500 text-xs font-bold">Last Updated: July 4, 2026</p>

        <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 text-xs leading-relaxed shadow-sm">
          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">1. Introduction & Scope</h3>
            <p className="text-slate-600 font-medium">
              At <strong className="text-blue-600 font-bold">TaxShield Advisors</strong>, we are committed to safeguarding the confidentiality and integrity of your corporate and personal financial parameters. This Privacy Policy documents how we collect, store, secure, and process your PAN details, GST logs, business bank ledgers, and other files.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">2. Information Collection</h3>
            <p className="text-slate-600 font-medium">
              We collect information provided directly by you when submitting an Enquiry form, requesting a Quote callback, or booking a statutory CA Consultation slot. This includes your name, email address, mobile number, company registration details, HSN codes, and any attached tax documents (Form 16, prior audit sheets, etc.).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">3. Data Security & Storage</h3>
            <p className="text-slate-600 font-medium">
              All files and documents uploaded via our secure booking panel are immediately stored in an ISO 27001-compliant cloud vault. We execute SSL encryption during file transport and implement strict access-controls preventing unauthorized staff review. We do not sell or share client databases under any circumstances.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-slate-900 font-extrabold text-sm font-display">4. ICAI Compliance</h3>
            <p className="text-slate-600 font-medium">
              This policy is structured in strict alignment with professional confidentiality parameters outlined in the Chartered Accountants Act, 1949 and subsequent guidelines issued by the Institute of Chartered Accountants of India (ICAI).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
