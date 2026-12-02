import React, { useState } from 'react';
import { 
  Calculator, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  MIN_AREA_SQFT,
  MAX_AREA_SQFT,
  clampAreaSqFt,
  areaToSliderPos,
  sliderPosToArea,
  formatCurrencyINR,
  formatHandoverTimeline,
} from '../utils/areaScale';

export default function EstimatorTool() {
  const [projectType, setProjectType] = useState('interior_only');
  const [finishTier, setFinishTier] = useState('premium');
  const [sqFt, setSqFt] = useState(2500);

  // Rate per sq.ft calculation (Anchored at ₹1,000/sq.ft baseline)
  const getRatePerSqFt = () => {
    let base = 1000; // Standard Turnkey
    if (finishTier === 'luxury') base = 1450;
    if (finishTier === 'royal') base = 2100;

    if (projectType === 'institutional') base = Math.round(base * 1.05);
    if (projectType === 'villa') base = Math.round(base * 1.35);

    return base;
  };

  const safeSqFt = clampAreaSqFt(sqFt);
  const rate = getRatePerSqFt();
  const totalEstimatedCost = rate * safeSqFt;
  const civilShare = Math.round(totalEstimatedCost * (projectType === 'interior_only' ? 0.15 : projectType === 'institutional' ? 0.50 : 0.45));
  const interiorShare = Math.round(totalEstimatedCost * (projectType === 'interior_only' ? 0.65 : projectType === 'institutional' ? 0.30 : 0.35));
  const mepShare = totalEstimatedCost - civilShare - interiorShare;
  const handoverLabel = formatHandoverTimeline(safeSqFt);

  return (
    <section className="py-20 md:py-24 bg-[#FBFBFA] border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold shadow-soft-sm">
            <Calculator className="w-3.5 h-3.5 text-amber-600" />
            <span>Quick Architectural Estimator • Starting ₹1,000 / Sq. Ft</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
            Instant Construction & <span className="text-gradient-gold">Interior Budget Calculator</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Select your typology, area, and finish grade to see immediate cost projections, category breakdowns, and delivery timelines.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls */}
          <div className="md:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-soft space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">
                1. Project Typology:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'interior_only', label: 'Luxury Interior Fitout', sub: 'Apartment / Villa Interior' },
                  { id: 'institutional', label: 'Educational & Campus', sub: 'Classrooms / Labs / Univ' },
                  { id: 'commercial', label: 'Corporate & Retail', sub: 'Office / Boutique Fitout' },
                  { id: 'villa', label: 'Turnkey Villa Build', sub: 'Civil + Bespoke Interiors' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProjectType(opt.id)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      projectType === opt.id
                        ? 'bg-amber-50 border-amber-500 text-slate-900 ring-1 ring-amber-500 shadow-soft-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-900">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">
                2. Finish Grade Tier:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'premium', label: 'Standard', rate: '₹1,000/sqft' },
                  { id: 'luxury', label: 'Luxury', rate: '₹1,450/sqft' },
                  { id: 'royal', label: 'Royal Atelier', rate: '₹2,100/sqft' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFinishTier(opt.id)}
                    className={`p-2.5 rounded-2xl text-center border transition-all ${
                      finishTier === opt.id
                        ? 'bg-teal-50 border-teal-600 text-teal-950 ring-1 ring-teal-600 shadow-soft-sm font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className="text-[10px] text-teal-700 font-bold">{opt.rate}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-700 mb-2 gap-2">
                <span>3. Built-Up Area (50 – 10,00,000 Sq. Ft):</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={MIN_AREA_SQFT}
                    max={MAX_AREA_SQFT}
                    value={sqFt}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === '') setSqFt('');
                      else setSqFt(Math.min(MAX_AREA_SQFT, Math.max(0, Number(raw))));
                    }}
                    onBlur={() => setSqFt(clampAreaSqFt(sqFt))}
                    className="w-28 px-2.5 py-1 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-extrabold text-xs text-right focus:outline-none focus:border-amber-500"
                    aria-label="Enter built-up area in sq.ft"
                  />
                  <span className="text-[11px] font-semibold text-slate-500 normal-case">sq. ft</span>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="1"
                value={areaToSliderPos(safeSqFt)}
                onChange={(e) => setSqFt(sliderPosToArea(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                aria-label="Built-up area logarithmic slider"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[50, 500, 2500, 25000, 250000, 1000000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSqFt(val)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-all ${
                      safeSqFt === val
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    {val.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Includes 10-year structural engineering warranty, MEP blueprints, and fixed-price BOQ guarantee.</span>
            </div>
          </div>

          {/* Recommended Blueprint Output */}
          <div className="md:col-span-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-teal-50/70 border border-amber-200 shadow-soft-lg flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                  Estimated Investment
                </span>
                <span className="text-xs text-emerald-800 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  {handoverLabel}
                </span>
              </div>

              <div>
                <div className="text-xs text-slate-500 font-medium">Preliminary Turnkey Estimate ({safeSqFt.toLocaleString()} Sq. Ft)</div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 mt-1">
                  {formatCurrencyINR(totalEstimatedCost)}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Approx. ₹{rate.toLocaleString()} per sq. ft built-up</div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center shadow-soft-sm">
                  <div className="font-heading font-bold text-sm text-amber-700">{formatCurrencyINR(civilShare)}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Civil &amp; RCC</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center shadow-soft-sm">
                  <div className="font-heading font-bold text-sm text-teal-700">{formatCurrencyINR(interiorShare)}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Interiors</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-center shadow-soft-sm">
                  <div className="font-heading font-bold text-sm text-slate-900">{formatCurrencyINR(mepShare)}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">MEP &amp; Auto</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5 text-xs text-slate-600 shadow-soft-sm">
                <div className="font-bold text-slate-800">Included In This Scope:</div>
                <div>• Seismic-compliant RCC framing or complete demolition</div>
                <div>• Italian marble flooring & Blum-hardware modular kitchen</div>
                <div>• Concealed Finolex wiring, CPVC plumbing & VRV ducting</div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200">
              <Link
                to={`/quote?${new URLSearchParams({
                  type: projectType === 'interior_only' ? 'apartment' : projectType,
                  tier: finishTier === 'royal' ? 'ultra' : finishTier,
                  area: String(safeSqFt),
                }).toString()}`}
                className="w-full py-4 rounded-2xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white flex items-center justify-center gap-2 transition-all shadow-soft-gold"
              >
                <span>Open Full BOQ Builder Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
