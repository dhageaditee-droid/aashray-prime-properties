"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { calculateEMI, formatINR } from "@/lib/utils";

export function EMICalculator({ initialAmount = 4000000 }: { initialAmount?: number }) {
  const [amount, setAmount] = useState(initialAmount);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => calculateEMI(amount, rate, years), [amount, rate, years]);

  return (
    <div className="bg-canvas border border-stone rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-1">
            <Calculator className="w-3.5 h-3.5" />
            <span>Home Loan Planner</span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
            EMI Calculator
          </h3>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.16em] text-stone-dark">Monthly EMI</div>
          <div className="font-display font-bold text-2xl sm:text-3xl text-ink tabular-nums">
            {formatINR(result.monthlyEMI)}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-xs font-medium text-graphite">Loan Amount</label>
            <span className="font-display font-semibold text-base text-ink tabular-nums">
              {formatINR(amount, true)}
            </span>
          </div>
          <input
            type="range"
            min={500000}
            max={50000000}
            step={100000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="luxury-slider"
          />
          <div className="flex justify-between text-[10px] text-stone-dark mt-1.5">
            <span>₹5 Lakh</span>
            <span>₹5 Cr</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-xs font-medium text-graphite">Interest Rate (p.a.)</label>
            <span className="font-display font-semibold text-base text-ink tabular-nums">
              {rate.toFixed(1)}%
            </span>
          </div>
          <input
            type="range"
            min={6.5}
            max={14}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="luxury-slider"
          />
        </div>

        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-xs font-medium text-graphite">Tenure</label>
            <span className="font-display font-semibold text-base text-ink tabular-nums">
              {years} Years
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="luxury-slider"
          />
        </div>
      </div>

      {/* Breakdown Bar + Numbers */}
      <div className="bg-ivory rounded-2xl p-5 space-y-4 border border-stone/60">
        <div className="h-2.5 w-full rounded-full bg-beige overflow-hidden flex">
          <div
            className="h-full bg-ink transition-all duration-300"
            style={{ width: `${result.principalPercent}%` }}
          />
          <div
            className="h-full bg-bronze transition-all duration-300"
            style={{ width: `${result.interestPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div>
            <div className="flex items-center gap-1.5 text-stone-dark mb-0.5">
              <span className="w-2 h-2 rounded-full bg-ink" />
              <span>Principal</span>
            </div>
            <div className="font-semibold text-ink tabular-nums">{formatINR(amount, true)}</div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-stone-dark mb-0.5">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              <span>Interest</span>
            </div>
            <div className="font-semibold text-ink tabular-nums">
              {formatINR(result.totalInterest, true)}
            </div>
          </div>
          <div>
            <div className="text-stone-dark mb-0.5">Total</div>
            <div className="font-semibold text-ink tabular-nums">
              {formatINR(result.totalPayment, true)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
