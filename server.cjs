var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
app.use((req, res, next) => {
  if (process.env.NODE_ENV === "production" && req.headers["x-forwarded-proto"] !== "https") {
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
});
app.use((req, res, next) => {
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https:; frame-ancestors 'self' https://ai.studio https://*.google.com;"
  );
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});
var ai = null;
if (process.env.GEMINI_API_KEY) {
  ai = new import_genai.GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY is not defined. AI Chat Assistant will run in fallback simulated mode.");
}
var enquiries = [
  { id: "e1", name: "Ananya Sharma", email: "ananya@example.com", phone: "+91 98765 43210", service: "GST Registration", message: "Starting a new IT consulting firm. Need GST registration on priority.", date: "2026-07-04T10:30:00Z", status: "New" },
  { id: "e2", name: "Rajesh Patel", email: "rajesh@patelmetals.com", phone: "+91 91234 56789", service: "Income Tax Return Filing", message: "Need to file ITR-3 for my manufacturing business. Last year turnover was 1.2 Cr.", date: "2026-07-03T15:45:00Z", status: "Contacted" },
  { id: "e3", name: "Vikram Malhotra", email: "vikram@fintechstart.io", phone: "+91 99999 88888", service: "Company Incorporation", message: "Looking to incorporate a Private Limited Company with 3 directors.", date: "2026-07-02T11:20:00Z", status: "Completed" }
];
var appointments = [
  { id: "a1", name: "Amit Verma", email: "amit.verma@techcorp.in", phone: "+91 88888 77777", service: "Tax Planning & Advisory", date: "2026-07-08", time: "11:00 AM", documents: ["PAN_Card.pdf", "Form_16_FY25.pdf"], status: "Confirmed", paidAmount: 500 },
  { id: "a2", name: "Priya Nair", email: "priya.nair@freelancer.com", phone: "+91 77777 66666", service: "GST Notice Response", date: "2026-07-09", time: "03:30 PM", documents: ["GST_Notice_2026_01.pdf"], status: "Pending", paidAmount: 0 }
];
var uploadedDocuments = [
  { id: "d1", name: "PAN_Card.pdf", size: "1.2 MB", type: "PDF", uploadedBy: "Amit Verma", date: "2026-07-04", category: "KYC" },
  { id: "d2", name: "Form_16_FY25.pdf", size: "3.4 MB", type: "PDF", uploadedBy: "Amit Verma", date: "2026-07-04", category: "Income Tax" },
  { id: "d3", name: "GST_Notice_2026_01.pdf", size: "2.1 MB", type: "PDF", uploadedBy: "Priya Nair", date: "2026-07-04", category: "GST" },
  { id: "d4", name: "Form_26AS_FY25.xlsx", size: "450 KB", type: "Excel", uploadedBy: "System", date: "2026-07-01", category: "Tax Credits" }
];
var customServices = [
  { id: "s1", title: "GST Registration", category: "GST", description: "Get your Goods and Services Tax registration hassle-free under 3 working days.", price: "\u20B91,499", timeline: "3 Days", popularity: "High" },
  { id: "s2", title: "GST Return Filing", category: "GST", description: "Regular filing of GSTR-1, GSTR-3B, and GSTR-9 annual returns for businesses.", price: "\u20B9999/month", timeline: "Monthly", popularity: "High" },
  { id: "s3", title: "Income Tax Return (ITR)", category: "Income Tax", description: "Tax filing for individuals, salaried employees, freelancers, and businesses.", price: "\u20B91,199 onwards", timeline: "5 Days", popularity: "High" },
  { id: "s4", title: "Company Incorporation", category: "Business Setup", description: "Private Limited, LLP, Partnership, or Proprietorship firm setup from scratch.", price: "\u20B96,499", timeline: "10 Days", popularity: "Medium" },
  { id: "s5", title: "TDS / TCS Filing", category: "Income Tax", description: "Quarterly return filing for withholding taxes (Form 24Q, 26Q, 27Q) with zero errors.", price: "\u20B91,999/quarter", timeline: "Quarterly", popularity: "Medium" },
  { id: "s6", title: "Accounting & Bookkeeping", category: "Accounting", description: "End-to-end cloud bookkeeping, payroll, and monthly financial statements generation.", price: "\u20B94,999/month", timeline: "Ongoing", popularity: "Medium" }
];
var customBlogs = [
  {
    id: "b1",
    title: "Understanding GST Composition Scheme: Rules, Eligibility & Benefits",
    category: "GST",
    summary: "Discover if the composition scheme under GST is beneficial for your small business and how to register for it.",
    content: "The GST Composition Scheme is a simple and easy scheme for small taxpayers under GST. Small taxpayers can get rid of tedious GST formalities and pay GST at a fixed rate of turnover. This scheme can be opted by any taxpayer whose turnover is less than Rs 1.5 Crore. Under the scheme, businesses pay a nominal tax rate (typically 1% for manufacturers/traders, 5% for restaurants, and 6% for other service providers) but are restricted from claiming Input Tax Credit (ITC) or collecting GST from customers. It drastically reduces compliance overhead and simplifies taxation for micro and small enterprises.",
    author: "CA Ramesh Kumar",
    date: "2026-07-03",
    readTime: "5 min read"
  },
  {
    id: "b2",
    title: "New vs. Old Tax Regime: Which One Saves You More Money in FY 2026-27?",
    category: "Income Tax",
    summary: "A detailed comparison of tax slabs, deductions, and exemptions to help you choose the best tax regime.",
    content: "Choosing between the New Tax Regime and the Old Tax Regime remains one of the biggest tax planning questions. The New Regime offers lower tax rates but completely strips away popular deductions like HRA, LTA, Section 80C (PPF, LIC, ELSS), and 80D (health insurance). On the other hand, the Old Regime permits all deductions but has higher tax brackets. For high-income earners with substantial investments, the Old Regime might still offer savings, but for salaried professionals with moderate savings, the New Regime (now standard by default) with its elevated standard deduction of Rs. 75,000 provides unmatched ease and financial liquidity. Use our interactive calculator to check your customized slab savings!",
    author: "CA Sneha Sen",
    date: "2026-07-01",
    readTime: "7 min read"
  },
  {
    id: "b3",
    title: "The Essential Startup Compliance Checklist for Indian Founders",
    category: "Business Setup",
    summary: "From MCA filings to auditor appointments, here are the non-negotiable compliances for your Private Limited company.",
    content: "Failing compliance checks can shut a startup down before it takes off. For a newly incorporated Private Limited Company, key immediate milestones include: 1. Appointment of first Auditor within 30 days. 2. Filing of Commencement of Business (Form INC-20A) within 180 days. 3. Monthly GST return filing (if registered). 4. Quarterly TDS payment and filing. 5. Annual ROC filing (Form MGT-7 and AOC-4). Setting up these systems early with a professional partner ensures seamless audits, hassle-free equity financing, and zero regulatory penalty burdens.",
    author: "CA Ramesh Kumar",
    date: "2026-06-25",
    readTime: "8 min read"
  }
];
var siteSettings = {
  companyName: "TaxShield Advisors",
  tagline: "Expert Tax, Accounting & Business Compliance Partner",
  gstin: "07AAAAA1111A1Z1",
  pan: "AAAAA1111A",
  phone: "+91 98111 22222",
  whatsapp: "+91 98111 22222",
  email: "consult@taxshield.in",
  address: "Suite 405, 4th Floor, Connaught Place, New Delhi, Delhi 110001",
  officeHours: "Monday - Saturday: 9:30 AM - 6:30 PM",
  socialLinks: {
    linkedin: "https://linkedin.com/company/taxshield",
    twitter: "https://twitter.com/taxshield",
    facebook: "https://facebook.com/taxshield",
    youtube: "https://youtube.com/taxshield"
  }
};
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }
  const systemPrompt = `You are "TaxShield AI", a highly professional, expert Chartered Accountant and Tax Advisor chatbot representing the accounting firm "TaxShield Advisors".
Your goal is to answer tax, GST, business setup, and compliance-related questions accurately based on Indian taxation laws (Income Tax Act, GST Acts, Companies Act) and corporate financial guidelines.
Provide polite, structured, scannable, and helpful responses.
Always offer the user to:
1. Book a professional consultation via our integrated Scheduler.
2. Request a call back from one of our partner CAs.
3. Submit a document for review in our secure Client Portal.
Keep your tone authoritative, reassuring, structured with bullet points, and clearly formatted.
Never give illegal tax evasion advice. Focus on smart legal tax planning and direct compliance.`;
  try {
    if (ai) {
      const contentsList = [];
      if (history && Array.isArray(history)) {
        history.forEach((h) => {
          contentsList.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.content }]
          });
        });
      }
      contentsList.push({
        role: "user",
        parts: [{ text: message }]
      });
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7
        }
      });
      const responseText = response.text || "I apologize, but I couldn't generate a response. Please schedule a call with our experts for precise advice.";
      return res.json({ reply: responseText });
    } else {
      setTimeout(() => {
        let replyText = "";
        const lower = message.toLowerCase();
        if (lower.includes("gst") && lower.includes("register")) {
          replyText = `### GST Registration Guide:
GST registration is mandatory for service providers with annual turnover exceeding **\u20B920 Lakhs** (\u20B910 Lakhs for North-Eastern states) and goods suppliers exceeding **\u20B940 Lakhs**.

**Documents Required:**
* PAN Card of the Business / Proprietor
* Aadhaar Card
* Passport-sized photos of directors/owners
* Address proof of business place (Electricity bill/rent agreement)
* Bank statement or cancelled cheque

Would you like to register now? You can fill our **Get Quote** form or **Book an Appointment** in the header to get set up in 3 working days!`;
        } else if (lower.includes("itr") || lower.includes("income tax") || lower.includes("regime")) {
          replyText = `### Income Tax Filings & Tax Regime Choice:
For FY 2026-27, the **New Tax Regime** is the default option, featuring lower rates and an elevated Standard Deduction of **\u20B975,000**.
However, if you have high deductions such as HRA, Home Loan Interest (Section 24b), PPF (Section 80C), or Medical Insurance (Section 80D), the **Old Tax Regime** might save you more money.

You can calculate your detailed tax savings using our **Tax Calculator** page! Our certified CAs can also evaluate your portfolio. Please use our **Schedule Booking** system to set up a personalized tax planning call.`;
        } else if (lower.includes("incorpor") || lower.includes("company") || lower.includes("private limited")) {
          replyText = `### Starting a Private Limited Company:
Incorporate your Private Limited Company or LLP quickly and professionally with TaxShield.

**Key Steps:**
1. Secure Digital Signature Certificates (DSC)
2. Obtain Director Identification Numbers (DIN)
3. Reserve Name via SPICe+ Part A
4. Draft MoA and AoA
5. File incorporation with PAN, TAN, and EPFO/ESIC registrations in SPICe+ Part B

**Average Timeline:** 7 to 10 working days.

Get started by booking an online setup consultation under our **Appointment** tab, or request a quick callback!`;
        } else {
          replyText = `### Thank you for contacting TaxShield Advisors!
As a leading Chartered Accountancy firm, we provide professional services across India in:
* **Taxation:** GST & Income Tax returns, TDS, Tax Planning, Notice replies.
* **Corporate Law:** Company/LLP incorporation, ROC filing, Board resolutions.
* **Accounting:** Regular bookkeeping, Virtual CFO, Payroll management.
* **Audits & Certification:** Internal audit, Tax Audit support.

To get personalized advice on "${message}", you can:
1. \u{1F4C5} **Book a direct call** on our interactive Booking Calendar.
2. \u{1F4DE} **Request a Call Back** using the fast callback form in the Contact section.
3. \u{1F510} Log in to our **Client Portal** to securely upload financial papers for direct CA review.`;
        }
        res.json({ reply: replyText });
      }, 800);
    }
  } catch (err) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: "Failed to process chat response. Please try again." });
  }
});
app.get("/api/enquiries", (req, res) => {
  res.json(enquiries);
});
app.post("/api/enquiries", (req, res) => {
  const { name, email, phone, service, message, budget, turnover } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: "Name and Phone are required" });
  }
  const newEnquiry = {
    id: "e" + (enquiries.length + 1),
    name,
    email: email || "N/A",
    phone,
    service: service || "General Query",
    message: message || `Quote request for Business: ${turnover || "N/A"}, Budget: ${budget || "N/A"}`,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    status: "New"
  };
  enquiries.unshift(newEnquiry);
  res.json({ success: true, enquiry: newEnquiry });
});
app.put("/api/enquiries/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const enquiry = enquiries.find((e) => e.id === id);
  if (enquiry) {
    enquiry.status = status;
    res.json({ success: true, enquiry });
  } else {
    res.status(404).json({ error: "Enquiry not found" });
  }
});
app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});
app.post("/api/appointments", (req, res) => {
  const { name, email, phone, service, date, time, documents, paidAmount } = req.body;
  if (!name || !phone || !date || !time) {
    return res.status(400).json({ error: "Name, Phone, Date, and Time are required" });
  }
  const newAppointment = {
    id: "a" + (appointments.length + 1),
    name,
    email: email || "N/A",
    phone,
    service: service || "General Consultation",
    date,
    time,
    documents: documents || [],
    status: "Confirmed",
    paidAmount: paidAmount || 0
  };
  appointments.unshift(newAppointment);
  if (documents && Array.isArray(documents)) {
    documents.forEach((doc) => {
      uploadedDocuments.unshift({
        id: "d" + (uploadedDocuments.length + 1),
        name: doc,
        size: "1.5 MB",
        type: doc.toLowerCase().endsWith(".pdf") ? "PDF" : "Image",
        uploadedBy: name,
        date,
        category: service
      });
    });
  }
  res.json({ success: true, appointment: newAppointment });
});
app.put("/api/appointments/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const appointment = appointments.find((a) => a.id === id);
  if (appointment) {
    appointment.status = status;
    res.json({ success: true, appointment });
  } else {
    res.status(404).json({ error: "Appointment not found" });
  }
});
app.get("/api/documents", (req, res) => {
  res.json(uploadedDocuments);
});
app.post("/api/documents", (req, res) => {
  const { name, size, type, uploadedBy, category } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Document name is required" });
  }
  const newDoc = {
    id: "d" + (uploadedDocuments.length + 1),
    name,
    size: size || "1.0 MB",
    type: type || "PDF",
    uploadedBy: uploadedBy || "Client",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    category: category || "General"
  };
  uploadedDocuments.unshift(newDoc);
  res.json({ success: true, document: newDoc });
});
app.get("/api/services", (req, res) => {
  res.json(customServices);
});
app.post("/api/services", (req, res) => {
  const { title, category, description, price, timeline, popularity } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required" });
  }
  const newService = {
    id: "s" + (customServices.length + 1),
    title,
    category: category || "General Setup",
    description,
    price: price || "Custom Quote",
    timeline: timeline || "Varies",
    popularity: popularity || "Medium"
  };
  customServices.push(newService);
  res.json({ success: true, service: newService });
});
app.put("/api/services/:id", (req, res) => {
  const { id } = req.params;
  const { title, category, description, price, timeline, popularity } = req.body;
  const serviceIdx = customServices.findIndex((s) => s.id === id);
  if (serviceIdx !== -1) {
    customServices[serviceIdx] = {
      ...customServices[serviceIdx],
      title: title || customServices[serviceIdx].title,
      category: category || customServices[serviceIdx].category,
      description: description || customServices[serviceIdx].description,
      price: price || customServices[serviceIdx].price,
      timeline: timeline || customServices[serviceIdx].timeline,
      popularity: popularity || customServices[serviceIdx].popularity
    };
    res.json({ success: true, service: customServices[serviceIdx] });
  } else {
    res.status(404).json({ error: "Service not found" });
  }
});
app.delete("/api/services/:id", (req, res) => {
  const { id } = req.params;
  const initialLen = customServices.length;
  customServices = customServices.filter((s) => s.id !== id);
  if (customServices.length < initialLen) {
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Service not found" });
  }
});
app.get("/api/blogs", (req, res) => {
  res.json(customBlogs);
});
app.post("/api/blogs", (req, res) => {
  const { title, category, summary, content, author, readTime } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }
  const newBlog = {
    id: "b" + (customBlogs.length + 1),
    title,
    category: category || "Taxation",
    summary: summary || title,
    content,
    author: author || "Senior CA",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    readTime: readTime || "5 min read"
  };
  customBlogs.unshift(newBlog);
  res.json({ success: true, blog: newBlog });
});
app.put("/api/blogs/:id", (req, res) => {
  const { id } = req.params;
  const { title, category, summary, content, author, readTime } = req.body;
  const blogIdx = customBlogs.findIndex((b) => b.id === id);
  if (blogIdx !== -1) {
    customBlogs[blogIdx] = {
      ...customBlogs[blogIdx],
      title: title || customBlogs[blogIdx].title,
      category: category || customBlogs[blogIdx].category,
      summary: summary || customBlogs[blogIdx].summary,
      content: content || customBlogs[blogIdx].content,
      author: author || customBlogs[blogIdx].author,
      readTime: readTime || customBlogs[blogIdx].readTime
    };
    res.json({ success: true, blog: customBlogs[blogIdx] });
  } else {
    res.status(404).json({ error: "Blog not found" });
  }
});
app.delete("/api/blogs/:id", (req, res) => {
  const { id } = req.params;
  const initialLen = customBlogs.length;
  customBlogs = customBlogs.filter((b) => b.id !== id);
  if (customBlogs.length < initialLen) {
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Blog not found" });
  }
});
app.get("/api/settings", (req, res) => {
  res.json(siteSettings);
});
app.put("/api/settings", (req, res) => {
  const { companyName, tagline, gstin, pan, phone, whatsapp, email, address, officeHours, socialLinks } = req.body;
  siteSettings = {
    companyName: companyName || siteSettings.companyName,
    tagline: tagline || siteSettings.tagline,
    gstin: gstin || siteSettings.gstin,
    pan: pan || siteSettings.pan,
    phone: phone || siteSettings.phone,
    whatsapp: whatsapp || siteSettings.whatsapp,
    email: email || siteSettings.email,
    address: address || siteSettings.address,
    officeHours: officeHours || siteSettings.officeHours,
    socialLinks: socialLinks || siteSettings.socialLinks
  };
  res.json({ success: true, settings: siteSettings });
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Running on http://localhost:${PORT} under ${process.env.NODE_ENV || "development"} mode.`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
