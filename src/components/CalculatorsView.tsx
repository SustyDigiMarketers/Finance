import React, { useState } from "react";
import { 
  Calculator, 
  ArrowRightLeft, 
  Receipt, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Layers, 
  HelpCircle,
  Percent
} from "lucide-react";

export default function CalculatorsView() {
  const [activeCalc, setActiveCalc] = useState("income-tax");

  const calculatorTabs = [
    { id: "income-tax", label: "Income Tax (Old vs New)", icon: Calculator, desc: "Compare tax slabs under FY 2026-27 budgets side-by-side" },
    { id: "gst", label: "GST Inclusive/Exclusive", icon: Receipt, desc: "Calculate CGST/SGST breakdown with varying rates" },
    { id: "tds", label: "TDS Withholding", icon: ArrowRightLeft, desc: "Estimate tax deductions on contracts & professional fees" },
    { id: "emi", label: "Business Loan EMI", icon: TrendingUp, desc: "Calculate monthly installments & amortization schedules" }
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50/50 py-16 cyber-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase tracking-widest font-mono">Precision Tools</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-slate-900">
            Professional <span className="text-brand-gradient">Tax &amp; Savings Estimators</span>
          </h2>
          <p className="text-slate-500 text-sm">
            Make informed tax decisions. Calculate your tax burden instantly under current Indian regulatory laws with our live estimators.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {calculatorTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeCalc === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCalc(tab.id)}
                className={`p-5 rounded-2xl text-left transition-all border cursor-pointer ${
                  isSelected 
                    ? "bg-white border-rose-500/20 shadow-md text-slate-950 ring-1 ring-rose-500/10" 
                    : "bg-white/60 border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-850"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                    isSelected ? "bg-brand-gradient text-white border-transparent" : "bg-slate-50 border-slate-200 text-slate-400"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                    {tab.id.replace("-", " ")}
                  </span>
                </div>
                <h4 className="text-slate-900 text-xs font-bold mb-1 font-display">{tab.label}</h4>
                <p className="text-[10px] text-slate-400 leading-tight">{tab.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Active Calculator Component Screen */}
        <div className="bg-white border border-slate-250/50 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-100 transition-all duration-300">
          {activeCalc === "income-tax" && <IncomeTaxCalculator />}
          {activeCalc === "gst" && <GSTCalculator />}
          {activeCalc === "tds" && <TDSCalculator />}
          {activeCalc === "emi" && <EMICalculator />}
        </div>

      </div>
    </div>
  );
}

// 1. INCOME TAX CALCULATOR: Old vs New Regime side-by-side
function IncomeTaxCalculator() {
  const [income, setIncome] = useState(850000);
  const [ded80c, setDed80c] = useState(150000); // 80C deductions (max 1.5L)
  const [ded80d, setDed80d] = useState(25000); // 80D medical (max 25k)
  const [homeLoan, setHomeLoan] = useState(0); // 24b home loan interest (max 2L)
  const [hra, setHra] = useState(0); // HRA

  // FY 2026-27 New Tax Regime Brackets
  const calculateNewRegime = (gross: number) => {
    const stdDed = 75000;
    const taxableIncome = Math.max(0, gross - stdDed);
    
    // If taxable income under 12L, full rebate under Section 87A (Nil tax)
    if (taxableIncome <= 1200000) {
      return { taxableIncome, taxBeforeCess: 0, cess: 0, totalTax: 0 };
    }

    let remaining = taxableIncome;
    let tax = 0;

    // Up to 4L: Nil
    const b1Limit = 400000;
    remaining -= b1Limit;

    // 4L to 8L -> 5%
    if (remaining > 0) {
      const b2Amt = Math.min(400000, remaining);
      tax += b2Amt * 0.05;
      remaining -= b2Amt;
    }

    // 8L to 12L -> 10%
    if (remaining > 0) {
      const b3Amt = Math.min(400000, remaining);
      tax += b3Amt * 0.10;
      remaining -= b3Amt;
    }

    // 12L to 16L -> 15%
    if (remaining > 0) {
      const b4Amt = Math.min(400000, remaining);
      tax += b4Amt * 0.15;
      remaining -= b4Amt;
    }

    // 16L to 20L -> 20%
    if (remaining > 0) {
      const b5Amt = Math.min(400000, remaining);
      tax += b5Amt * 0.20;
      remaining -= b5Amt;
    }

    // Above 20L -> 30%
    if (remaining > 0) {
      tax += remaining * 0.30;
    }

    const cess = Math.round(tax * 0.04);
    const totalTax = tax + cess;

    return { taxableIncome, taxBeforeCess: tax, cess, totalTax };
  };

  // Old Tax Regime Brackets
  const calculateOldRegime = (gross: number, d80c: number, d80d: number, sec24b: number, hraVal: number) => {
    const stdDed = 50000;
    const capped80C = Math.min(150000, d80c);
    const capped85D = Math.min(25000, d80d);
    const cappedHome = Math.min(200000, sec24b);

    const totalDeductions = stdDed + capped80C + capped85D + cappedHome + hraVal;
    const taxableIncome = Math.max(0, gross - totalDeductions);

    if (taxableIncome <= 500000) {
      return { taxableIncome, taxBeforeCess: 0, cess: 0, totalTax: 0, deductions: totalDeductions };
    }

    let remaining = taxableIncome;
    let tax = 0;

    // Up to 2.5L: Nil
    remaining -= 250000;

    // 2.5L to 5L -> 5%
    if (remaining > 0) {
      const b2Amt = Math.min(250000, remaining);
      tax += b2Amt * 0.05;
      remaining -= b2Amt;
    }

    // 5L to 10L -> 20%
    if (remaining > 0) {
      const b3Amt = Math.min(500000, remaining);
      tax += b3Amt * 0.20;
      remaining -= b3Amt;
    }

    // Above 10L -> 30%
    if (remaining > 0) {
      tax += remaining * 0.30;
    }

    const cess = Math.round(tax * 0.04);
    const totalTax = tax + cess;

    return { taxableIncome, taxBeforeCess: tax, cess, totalTax, deductions: totalDeductions };
  };

  const newRes = calculateNewRegime(income);
  const oldRes = calculateOldRegime(income, ded80c, ded80d, homeLoan, hra);

  const savingsDiff = Math.abs(newRes.totalTax - oldRes.totalTax);
  const isNewBetter = newRes.totalTax < oldRes.totalTax;

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h3 className="text-slate-950 font-extrabold text-lg font-display">Income Tax Regime Estimator (FY 2026-27)</h3>
          <p className="text-slate-500 text-xs">Determine your tax liability under the revised Union Budget tax brackets.</p>
        </div>
        <span className="self-start text-[10px] font-mono bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full uppercase font-bold">
          Budget 2026 Ready
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left inputs panel */}
        <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
          <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-2 font-display">Configure Income & Deductions</h4>
          
          {/* Gross Income Input */}
          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-xs text-slate-600 font-medium">Gross Annual Salary / Income (₹)</label>
              <span className="text-xs text-blue-600 font-bold font-mono">₹{income.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="300000"
              max="5000000"
              step="50000"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="pt-4 border-t border-slate-200/80 space-y-4">
            <h5 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">
              Deductions (Applicable to OLD Regime only)
            </h5>

            {/* Sec 80C */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Section 80C (PPF, Mutual Funds - Capped at 1.5L)</span>
                <span className="text-blue-600 font-bold font-mono">₹{Math.min(150000, ded80c).toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="200000"
                step="5000"
                value={ded80c}
                onChange={(e) => setDed80c(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            {/* Sec 80D */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Section 80D (Health Premium - Capped at 25k)</span>
                <span className="text-blue-600 font-bold font-mono">₹{Math.min(25000, ded80d).toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="50000"
                step="1000"
                value={ded80d}
                onChange={(e) => setDed80d(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            {/* HRA / Home Loan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Rent HRA Allowance (Annual)</label>
                <input
                  type="number"
                  value={hra}
                  onChange={(e) => setHra(Number(e.target.value))}
                  placeholder="e.g. ₹1,20,000"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Home Loan Interest Sec 24b</label>
                <input
                  type="number"
                  value={homeLoan}
                  onChange={(e) => setHomeLoan(Number(e.target.value))}
                  placeholder="e.g. Max ₹2,00,000"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right side calculation charts & recommendations */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Recommendation Banner */}
          <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl relative">
            <span className="absolute -top-2.5 right-4 bg-blue-600 text-white px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
              Optimal Choice
            </span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100/50 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-slate-900 font-bold text-sm font-display">
                  Choose the {isNewBetter ? "New Regime" : "Old Regime"}!
                </h4>
                <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                  You save <strong className="text-blue-600">₹{savingsDiff.toLocaleString()}</strong> by opting for the {isNewBetter ? "New Regime" : "Old Regime"} in FY 2026-27.
                </p>
              </div>
            </div>
          </div>

          {/* Side-by-Side comparison cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* New Regime Card */}
            <div className={`p-5 rounded-2xl border ${isNewBetter ? 'bg-white border-blue-200 shadow-sm' : 'bg-slate-50/50 border-slate-200'}`}>
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
                <span className="text-xs font-bold text-slate-700">New Tax Regime</span>
                <span className="text-[9px] font-mono bg-indigo-50 text-indigo-600 px-2 rounded border border-indigo-100">
                  Default Option
                </span>
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-500">
                  <span>Gross Income:</span>
                  <span>₹{income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Standard Deduction:</span>
                  <span>₹75,000</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Net Taxable:</span>
                  <span>₹{newRes.taxableIncome.toLocaleString()}</span>
                </div>
                <div className="border-t border-slate-100 my-2 pt-2 flex justify-between text-slate-900 font-bold text-base bg-slate-50 p-2 rounded-xl">
                  <span>Tax Due:</span>
                  <span className={isNewBetter ? "text-blue-600" : "text-slate-800"}>₹{newRes.totalTax.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Old Regime Card */}
            <div className={`p-5 rounded-2xl border ${!isNewBetter ? 'bg-white border-blue-200 shadow-sm' : 'bg-slate-50/50 border-slate-200'}`}>
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
                <span className="text-xs font-bold text-slate-700">Old Tax Regime</span>
                <span className="text-[9px] font-mono bg-slate-100 text-slate-500 px-2 rounded border border-slate-200">
                  Deductions Eligible
                </span>
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-500">
                  <span>Gross Income:</span>
                  <span>₹{income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Total Deductions:</span>
                  <span>₹{oldRes.deductions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Net Taxable:</span>
                  <span>₹{oldRes.taxableIncome.toLocaleString()}</span>
                </div>
                <div className="border-t border-slate-100 my-2 pt-2 flex justify-between text-slate-900 font-bold text-base bg-slate-50 p-2 rounded-xl">
                  <span>Tax Due:</span>
                  <span className={!isNewBetter ? "text-blue-600" : "text-slate-800"}>₹{oldRes.totalTax.toLocaleString()}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="text-[10px] text-slate-400 font-mono leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-150">
            * <strong>Disclaimers:</strong> Tax calculations include standard 4% Health & Education Cess. If taxable income under New Regime is below ₹12,00,000 (after standard deduction), tax rebate under Sec 87A makes it tax-free.
          </div>
        </div>

      </div>
    </div>
  );
}

// 2. GST CALCULATOR: inclusive / exclusive breakdown
function GSTCalculator() {
  const [netAmt, setNetAmt] = useState(10000);
  const [gstRate, setGstRate] = useState(18);
  const [calcType, setCalcType] = useState("add"); // "add" exclusive, "remove" inclusive

  const calculateGSTBreakdown = () => {
    let baseAmt = netAmt;
    let gstAmt = 0;
    let totalAmt = netAmt;

    if (calcType === "add") {
      gstAmt = Math.round(netAmt * (gstRate / 100));
      totalAmt = netAmt + gstAmt;
    } else {
      baseAmt = Math.round(netAmt / (1 + gstRate / 100));
      gstAmt = netAmt - baseAmt;
    }

    const cgst = Math.round(gstAmt / 2);
    const sgst = cgst;

    return { baseAmt, gstAmt, cgst, sgst, totalAmt };
  };

  const res = calculateGSTBreakdown();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-slate-950 font-extrabold text-base font-display">GST Inclusive / Exclusive Calculator</h3>
        <p className="text-slate-500 text-xs">Instantly partition tax elements into CGST, SGST, or IGST streams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Input */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-5">
          <div>
            <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Base Invoice Amount (₹)</label>
            <input
              type="number"
              value={netAmt}
              onChange={(e) => setNetAmt(Number(e.target.value))}
              placeholder="e.g. ₹10,000"
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">GST Rate Bracket</label>
              <select
                value={gstRate}
                onChange={(e) => setGstRate(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value={5}>5% (Basic Goods)</option>
                <option value={12}>12% (Standard)</option>
                <option value={18}>18% (Services/General)</option>
                <option value={28}>28% (Luxury Goods)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Calculation Direction</label>
              <div className="flex rounded-xl bg-slate-200/60 p-0.5 border border-slate-200">
                <button
                  onClick={() => setCalcType("add")}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all ${calcType === "add" ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  Add GST
                </button>
                <button
                  onClick={() => setCalcType("remove")}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all ${calcType === "remove" ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  Remove GST
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Output details */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-slate-850 text-xs font-bold uppercase tracking-wider font-mono border-b border-slate-200 pb-2 flex items-center gap-1.5 font-display">
              <Percent className="w-4 h-4 text-blue-600" /> Statutory GST Breakdown
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-500">
                <span>Base Taxable Amount:</span>
                <span className="text-slate-900 font-bold">₹{res.baseAmt.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Central GST (CGST - {gstRate/2}%):</span>
                <span className="text-slate-900 font-bold">₹{res.cgst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>State GST (SGST - {gstRate/2}%):</span>
                <span className="text-slate-900 font-bold">₹{res.sgst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 border-t border-slate-200 pt-2">
                <span>Total Accumulated GST:</span>
                <span className="text-blue-600 font-bold">₹{res.gstAmt.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 mt-4 pt-3 flex justify-between items-center text-slate-850 bg-white p-3.5 rounded-xl border border-blue-100 shadow-sm">
            <span className="text-xs font-bold font-display">Gross Invoice Value:</span>
            <span className="text-blue-600 font-mono text-base font-bold">₹{res.totalAmt.toLocaleString()}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// 3. TDS CALCULATOR
function TDSCalculator() {
  const [amount, setAmount] = useState(50000);
  const [section, setSection] = useState("194J"); // 194J Professional, 194C Contractor, etc.
  const [isPanRegistered, setIsPanRegistered] = useState(true);

  const calculateTDS = () => {
    let rate = 0;
    let label = "";

    switch (section) {
      case "194J":
        rate = 10;
        label = "Sec 194J - Professional & Technical Fees";
        break;
      case "194C":
        rate = 2; // corporate standard assumption.
        label = "Sec 194C - Subcontracts & Ad campaigns";
        break;
      case "194I":
        rate = 10;
        label = "Sec 194I - Commercial Building Rent";
        break;
      case "194H":
        rate = 5;
        label = "Sec 194H - Commission or Brokerage";
        break;
      default:
        rate = 10;
    }

    // Standard TDS spikes to flat 20% if NO PAN is registered
    if (!isPanRegistered) {
      rate = 20;
    }

    const tdsValue = Math.round(amount * (rate / 100));
    const netPayable = amount - tdsValue;

    return { rate, label, tdsValue, netPayable };
  };

  const res = calculateTDS();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-slate-950 font-extrabold text-base font-display">TDS Withholding Tax Estimator</h3>
        <p className="text-slate-500 text-xs">Formulate standard TDS withholdings and avoid ledger notice non-compliances.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Input */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
          <div>
            <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Invoice Payment Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-500 uppercase font-mono font-bold mb-1">Applicable TDS Section Category</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="194J">Section 194J - Professional / Technical fees (10%)</option>
              <option value="194C">Section 194C - Contractor / Advertising bills (2%)</option>
              <option value="194I">Section 194I - Commercial Rent of Land/Building (10%)</option>
              <option value="194H">Section 194H - Brokerage & Commissions (5%)</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div>
              <span className="block text-xs font-bold text-slate-800">Has Vendor PAN details?</span>
              <span className="block text-[10px] text-slate-400">If PAN is absent, flat 20% applies.</span>
            </div>
            <input
              type="checkbox"
              checked={isPanRegistered}
              onChange={(e) => setIsPanRegistered(e.target.checked)}
              className="w-4 h-4 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Output */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-slate-850 text-xs font-bold uppercase tracking-wider font-mono border-b border-slate-200 pb-2 font-display">
              Withholding Summary
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-500">
                <span>Section Scope:</span>
                <span className="text-slate-900 font-bold text-right">{res.label}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Withholding rate:</span>
                <span className="text-indigo-600 font-bold">{res.rate}%</span>
              </div>
              <div className="flex justify-between text-slate-500 border-t border-slate-200 pt-2">
                <span>TDS Amount to deduct:</span>
                <span className="text-red-500 font-bold">₹{res.tdsValue.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 mt-4 pt-3 flex justify-between items-center text-slate-850 bg-white p-3.5 rounded-xl border border-blue-100 shadow-sm">
            <span className="text-xs font-bold font-display">Net Payable to Vendor:</span>
            <span className="text-blue-600 font-mono text-base font-bold">₹{res.netPayable.toLocaleString()}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// 4. EMI LOAN CALCULATOR
function EMICalculator() {
  const [principal, setPrincipal] = useState(1500000); // 15L Business Loan
  const [rate, setRate] = useState(11.5); // 11.5% Corporate Rate
  const [tenure, setTenure] = useState(5); // 5 Years

  const calculateEMI = () => {
    const p = principal;
    const r = rate / 12 / 100; // monthly rate
    const n = tenure * 12; // monthly periods

    const emiVal = Math.round((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    const totalAmount = emiVal * n;
    const totalInterest = totalAmount - p;

    return { emiVal, totalAmount, totalInterest };
  };

  const res = calculateEMI();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-slate-950 font-extrabold text-base font-display">Business Loan EMI Calculator</h3>
        <p className="text-slate-500 text-xs">Forecast corporate debt parameters and evaluate monthly capital layouts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Input */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-5">
          {/* Principal Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 font-medium">Principal Loan Amount (₹)</span>
              <span className="text-blue-600 font-bold font-mono">₹{principal.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="100000"
              max="10000000"
              step="50000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Rate Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 font-medium">Interest Rate (%)</span>
              <span className="text-blue-600 font-bold font-mono">{rate}% p.a.</span>
            </div>
            <input
              type="range"
              min="5"
              max="24"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Tenure */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 font-medium">Tenure duration (Years)</span>
              <span className="text-blue-600 font-bold font-mono">{tenure} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Output */}
        <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-slate-850 text-xs font-bold uppercase tracking-wider font-mono border-b border-slate-200 pb-2 font-display">
              Debt Structure Summary
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-500">
                <span>Principal Borrowed:</span>
                <span className="text-slate-900 font-bold">₹{principal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Total Interest Payable:</span>
                <span className="text-indigo-600 font-bold">₹{res.totalInterest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Total Debt Outlay (Principal + Int):</span>
                <span className="text-slate-900 font-bold">₹{res.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 mt-4 pt-3 flex justify-between items-center text-slate-850 bg-white p-3.5 rounded-xl border border-blue-100 shadow-sm">
            <span className="text-xs font-bold font-display">Monthly EMI Instalment:</span>
            <span className="text-blue-600 font-mono text-base font-bold">₹{res.emiVal.toLocaleString()} / mo</span>
          </div>
        </div>

      </div>
    </div>
  );
}
