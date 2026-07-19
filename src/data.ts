import { CaseStudy } from "./types";

export const INDUSTRIES_SERVED = [
  { name: "IT Companies & SaaS", icon: "laptop", description: "Tax planning for cross-border SaaS, IP capitalization, and foreign inward remittances." },
  { name: "Hospitals & Clinics", icon: "activity", description: "Specialized doctors taxation, institutional audits, and medical equipment lease advisory." },
  { name: "Restaurants & cafes", icon: "utensils", description: "GST compliance for cloud kitchens, FSSAI consulting, and daily cash reconciliation." },
  { name: "Manufacturers", icon: "factory", description: "Inventory management, input tax credit (ITC) optimization, and manufacturing cost audits." },
  { name: "Exporters & Import", icon: "ship", description: "Filing LUT (Letter of Undertaking), IGST refund claims, and custom duty advisory." },
  { name: "Retailers & Supermarkets", icon: "shopping-bag", description: "Multi-branch GST billing, POS ledger reconciliation, and seasonal tax filing." },
  { name: "Freelancers & Creators", icon: "video", description: "Section 44ADA presumptive taxation, invoice templates, and global client payment tax setup." },
  { name: "NGOs & Trusts", icon: "heart", description: "80G & 12A registrations, CSR fund audit compliance, and FCRA filings." },
  { name: "Startups & VCs", icon: "rocket", description: "Founder equity advisory, cap-table compliance, valuation reports, and Angel Tax planning." },
  { name: "Schools & Academies", icon: "graduation-cap", description: "Education trust setups, payroll processing, and TDS compliance on professional fees." }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs1",
    title: "How a Popular Multi-City Restaurant Chain Saved ₹8.2 Lakhs Tax",
    industry: "Restaurants & Cafes",
    challenge: "The chain was not claiming eligible input tax credit on kitchen equipment and franchise fees under the 5% flat GST rate model.",
    solution: "Transitioned to the 18% GST model for their corporate catering arm and set up structured vendor invoicing for eligible capital goods credit.",
    result: "Unlocked accumulated ITC of ₹8.2 Lakhs and established a fully compliant inter-state logistics invoicing hub.",
    savedTax: "₹8,20,000 Saved"
  },
  {
    id: "cs2",
    title: "SaaS Startup GST Setup & Export LUT Advisory",
    industry: "IT Companies",
    challenge: "A newly incorporated tech startup was paying 18% IGST on export services due to lack of an active Letter of Undertaking (LUT).",
    solution: "Secured instant LUT from the GST department and restructured invoicing under 'Zero-rated supply' while automating regular FIRC matching.",
    result: "Improved cash liquidity by ₹15 Lakhs per quarter and cleared outstanding export compliance backlog within 10 days.",
    savedTax: "100% Export Tax Exemption"
  },
  {
    id: "cs3",
    title: "Comprehensive Hospital Accounting & TDS Clean-up",
    industry: "Hospitals & Healthcare",
    challenge: "A 150-bed multi-specialty hospital was facing multiple TDS mismatch notices under Section 194J on professional doctor fees.",
    solution: "Deployed automatic TDS tracking software matching doctor contracts, restructured ledger mapping, and filed revised corrective TDS returns.",
    result: "Resolved ₹4.2 Cr of outstanding demand notices and successfully passed annual statutory audits with clean certificates.",
    savedTax: "Resolved ₹42L Penalties"
  },
  {
    id: "cs4",
    title: "Retail Chain Inventory Audit & Statutory Compliance Setup",
    industry: "Retail & Supermarkets",
    challenge: "A retail supermarket chain with 7 outlets had severe physical stock vs ledger mismatch leading to potential GST penalty of ₹12 Lakhs.",
    solution: "Conducted double-pass physical audit, optimized the ERP integration, and customized the stock write-off GST compliance protocol.",
    result: "Aligned books with standard GST rules, reduced tax variance to 0.02%, and saved prospective audit penalties.",
    savedTax: "Zero Audit Penalties"
  }
];

export const COMPLIANCE_DEADLINES = [
  { id: "cd1", category: "GST", title: "GSTR-1 Monthly", description: "Filing of outward supplies (sales) for monthly taxpayers.", deadline: "11th of every month", status: "Upcoming" },
  { id: "cd2", category: "GST", title: "GSTR-3B Monthly", description: "Summary return and tax payment for monthly taxpayers.", deadline: "20th of every month", status: "Upcoming" },
  { id: "cd3", category: "TDS", title: "Quarterly TDS Payment", description: "Quarterly remittance of TDS collected in the prior quarter.", deadline: "7th of next month", status: "Upcoming" },
  { id: "cd4", category: "Income Tax", title: "Quarterly TDS Return", description: "Filing TDS return (Form 24Q/26Q) for withholding tax matching.", deadline: "31st of month following quarter", status: "Upcoming" },
  { id: "cd5", category: "Income Tax", title: "ITR Filing (Individuals)", description: "Annual income tax return filing deadline for non-audit cases.", deadline: "31st July 2026", status: "Critical" },
  { id: "cd6", category: "Income Tax", title: "ITR Filing (Audit Cases)", description: "Annual income tax return filing deadline for corporate and audit cases.", deadline: "31st October 2026", status: "Normal" },
  { id: "cd7", category: "ROC", title: "Form MGT-7", description: "Annual Return filing for Private Limited Companies.", deadline: "29th November (60 days from AGM)", status: "Normal" },
  { id: "cd8", category: "ROC", title: "Form AOC-4", description: "Filing of financial statements (Balance Sheet & P&L) with MCA.", deadline: "30th October (30 days from AGM)", status: "Normal" }
];

export const FAQS = [
  {
    category: "GST",
    q: "Is GST registration mandatory for selling on e-commerce platforms like Amazon or Flipkart?",
    a: "Yes, GST registration is legally mandatory for any business or individual selling products online via e-commerce platforms, irrespective of their annual turnover. However, sellers of exempt goods or services may be eligible for certain exceptions."
  },
  {
    category: "GST",
    q: "What is the difference between GSTR-1 and GSTR-3B?",
    a: "GSTR-1 is purely a reporting return where you disclose the invoice-wise details of all your outward sales/supplies. GSTR-3B is a monthly self-declaration summary return where you offset your output GST liability against eligible Input Tax Credit (ITC) and pay the balance net tax to the government."
  },
  {
    category: "GST",
    q: "What happens if I delay filing my GST return?",
    a: "Delaying GST filing attracts a standard late fee of ₹50 per day of delay (₹20 per day for NIL returns), capped at ₹5,000 per return. Additionally, interest at 18% per annum is payable on the net cash tax liability."
  },
  {
    category: "GST",
    q: "How can I verify if an Input Tax Credit (ITC) is safe to claim?",
    a: "To safely claim ITC, ensure: 1. You possess a valid tax invoice or debit note. 2. You have received the goods/services. 3. The vendor has filed their GSTR-1 and the invoice appears in your GSTR-2B. 4. You have paid the vendor within 180 days from the invoice date."
  },
  {
    category: "Income Tax",
    q: "What is Section 44ADA and who is eligible for presumptive taxation?",
    a: "Section 44ADA allows professionals like developers, doctors, CAs, and designers to file taxes presumptively. If your gross receipts are under ₹75 Lakhs, you can declare 50% of your gross receipts as taxable income and pay tax on that, saving huge accounting bookkeeping efforts."
  },
  {
    category: "Income Tax",
    q: "Can I switch back to the Old Tax Regime after opting for the New Tax Regime?",
    a: "Salaried individuals can choose between the Old and New regimes every year. However, taxpayers with business/professional income get a lifetime choice: once they switch out of the New Regime to the Old Regime, they can only switch back once and cannot change again."
  },
  {
    category: "Income Tax",
    q: "What is the benefit of filing an ITR even if my income is below the taxable limit?",
    a: "Filing a NIL ITR serves as essential proof of income, is mandatory for bank loan / credit card approvals, makes visa application processes smooth, and is required to claim refunds on any TDS deducted by banks or clients."
  },
  {
    category: "ROC & Business Setup",
    q: "What are the minimum requirements to incorporate a Private Limited Company?",
    a: "You need a minimum of 2 Directors (at least one must be an Indian resident), 2 Shareholders (can be the same as directors), a unique company name, and an active physical registered office address in India. There is no minimum capital requirement to get started."
  },
  {
    category: "ROC & Business Setup",
    q: "What is active compliance required after incorporating a company?",
    a: "Post-incorporation key compliances include: 1. Opening a business current account within 30 days. 2. Appointing first auditor within 30 days. 3. Filing Commencement of Business certificate (INC-20A) within 180 days. 4. Holding quarterly board meetings and regular filing of AOC-4 & MGT-7."
  },
  {
    category: "Payroll & HR Compliance",
    q: "When do EPF and ESIC registrations become mandatory for a business?",
    a: "EPF registration is mandatory for any establishment employing 20 or more employees. ESIC registration is mandatory once the workforce reaches 10 or more employees (in some states, 20) with salaries under ₹21,000 per month."
  }
];

export const STARTUP_STEPS = [
  { id: "st1", step: "Step 1: Choose Legal Entity", desc: "Decide between Proprietorship (solo), Partnership (simple team), LLP (limited liability with fewer compliances), or Private Limited (perfect for raising VC funding).", status: "Done" },
  { id: "st2", step: "Step 2: Digital Signatures & Name Approval", desc: "Obtain Digital Signature Certificates (DSC) for all founders and submit up to 2 preferred names on the MCA portal via RUN service.", status: "Done" },
  { id: "st3", step: "Step 3: Submit Incorporation (SPICe+)", desc: "File SPICe+ Part B along with MoA, AoA, and address proofs to MCA. This single form generates your Incorporation Certificate, PAN, TAN, and EPFO/ESIC registrations.", status: "Done" },
  { id: "st4", step: "Step 4: Bank Account & Share Capital", desc: "Open a zero-balance or corporate current bank account using your certificate of incorporation, and deposit the declared share capital within 180 days.", status: "Pending" },
  { id: "st5", step: "Step 5: File Commencement of Business (INC-20A)", desc: "File Form INC-20A with MCA along with the bank deposit statement to officially start corporate business transactions. Mandatory to avoid heavy fines.", status: "Pending" },
  { id: "st6", step: "Step 6: GST & MSME Registration", desc: "Register for GST to enable B2B billing and claim input tax credit. Register under Udyam MSME for government subsidy eligibility and priority lending benefits.", status: "Pending" },
  { id: "st7", step: "Step 7: Professional Bookkeeping & First Auditor", desc: "Appoint your statutory auditor within 30 days and set up cloud-based bookkeeping software to maintain clean ledgers from day one.", status: "Pending" }
];

export const TEAM_MEMBERS = [
  { name: "CA Ramesh Kumar", role: "Founder & Senior Partner", bio: "FCA, DISA with 15+ years of experience in Corporate Taxation, Auditing, and ROC Compliances. Former consultant with Big 4.", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256" },
  { name: "CA Sneha Sen", role: "Co-Founder & Direct Tax Lead", bio: "ACA, B.Com (Hons) with 8+ years of expertise in Startup Valuations, NRI Taxation, and representation before Income Tax Tribunals.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256" },
  { name: "CA Vipul Shah", role: "Indirect Tax & GST Specialist", bio: "Expert in complex GST structural planning, export refunds processing, and solving complicated GST notice inquiries.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256" }
];

export const TESTIMONIALS = [
  { name: "Suresh Gupta", role: "Founder, Gupta Foods & Caterers", comment: "TaxShield transformed our compliance from a stressful nightmare to a fully automated process. Their advisory saved us over ₹8 Lakhs on capital equipment ITC. Highly recommended!", rating: 5, date: "2 weeks ago" },
  { name: "Meera Nair", role: "CEO, Nexa Software Solutions", comment: "We incorporated our Pvt Ltd company through them. Digital signatures, PAN, TAN, bank account activation—everything was handled in just 8 days. Professional and prompt.", rating: 5, date: "1 month ago" },
  { name: "Vikrant Singh", role: "Independent UX Consultant", comment: "Filing taxes under Section 44ADA presumptive scheme was a breeze. Sneha mapped out all my international earnings and deductions. Great client portal too!", rating: 5, date: "3 weeks ago" }
];
