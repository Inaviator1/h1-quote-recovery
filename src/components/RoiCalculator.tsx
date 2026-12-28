"use client";

import { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const jobsFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function RoiCalculator() {
  const [volume, setVolume] = useState(300_000);
  const [jobSize, setJobSize] = useState(18_000);
  const [rate, setRate] = useState(8);

  const results = useMemo(() => {
    const monthly = volume * (rate / 100);
    const annual = monthly * 12;
    const jobs = jobSize > 0 ? monthly / jobSize : 0;
    return { monthly, annual, jobs };
  }, [volume, jobSize, rate]);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <CalcField
          id="volume"
          label="Monthly Unsold Quote Volume"
          value={volume}
          min={50_000}
          max={2_000_000}
          step={10_000}
          display={currency.format(volume)}
          onChange={setVolume}
        />
        <CalcField
          id="job-size"
          label="Average Job Size"
          value={jobSize}
          min={5_000}
          max={80_000}
          step={500}
          display={currency.format(jobSize)}
          onChange={setJobSize}
        />
        <CalcField
          id="rate"
          label="Conservative Recovery Rate"
          value={rate}
          min={2}
          max={20}
          step={0.5}
          display={`${rate}%`}
          onChange={setRate}
        />
      </div>

      <div className="calc-results" aria-live="polite">
        <Result label="Monthly Recovered Revenue" value={currency.format(results.monthly)} />
        <Result label="Annual Recovered Revenue" value={currency.format(results.annual)} />
        <Result label="Extra Jobs Closed per Month" value={jobsFormat.format(results.jobs)} />
        <p className="calc-note">
          Figures are estimates from the inputs above. Recovered revenue equals monthly unsold
          quote volume times the recovery rate. Extra jobs equal recovered revenue divided by
          average job size.
        </p>
      </div>
    </div>
  );
}

function CalcField({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="calc-field" htmlFor={id}>
      <span className="calc-label">
        <span>{label}</span>
        <strong>{display}</strong>
      </span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(clamp(Number(event.target.value), min, max))}
      />
      <input
        className="calc-number"
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={`${label} value`}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (Number.isFinite(next)) onChange(clamp(next, min, max));
        }}
      />
    </label>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="calc-result">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
