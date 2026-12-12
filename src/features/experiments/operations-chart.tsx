"use client";

import { useId, useState } from "react";

const samples = {
  shift: {
    name: "Shift",
    readings: [
      { label: "08:00", count: 21 },
      { label: "09:00", count: 35 },
      { label: "10:00", count: 43 },
      { label: "11:00", count: 38 },
      { label: "12:00", count: 26 },
      { label: "13:00", count: 48 },
    ],
  },
  week: {
    name: "Week",
    readings: [
      { label: "Mon", count: 167 },
      { label: "Tue", count: 194 },
      { label: "Wed", count: 182 },
      { label: "Thu", count: 224 },
      { label: "Fri", count: 210 },
    ],
  },
} as const;

const ranges = ["shift", "week"] as const;
type Range = (typeof ranges)[number];

export function OperationsChart() {
  const periodId = useId();
  const [range, setRange] = useState<Range>("shift");
  const [readingIndex, setReadingIndex] = useState(0);
  const { readings } = samples[range];
  const selected = readings[readingIndex];
  const ceiling =
    Math.ceil(Math.max(...readings.map(({ count }) => count)) / 10) * 10;

  return (
    <div className="experiment-stage operations">
      <div className="experiment-stage-header">
        <p className="experiment-label">Sample units produced</p>
        <fieldset className="experiment-period">
          <legend className="sr-only">Sample period</legend>
          {ranges.map((value) => (
            <label key={value}>
              <input
                className="sr-only"
                type="radio"
                name={`experiment-sample-period-${periodId}`}
                value={value}
                checked={range === value}
                onChange={() => {
                  setRange(value);
                  setReadingIndex(0);
                }}
              />
              <span>{samples[value].name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <p className="operations-reading" aria-live="polite">
        <strong>{selected.count} units</strong>
        <span>{selected.label}</span>
      </p>
      <ul className="operations-bars" aria-label="Sample readings">
        {readings.map(({ label, count }, index) => (
          <li key={label}>
            <button
              type="button"
              aria-label={`${label}, ${count} units`}
              aria-pressed={readingIndex === index}
              onClick={() => setReadingIndex(index)}
            >
              <span className="operations-track" aria-hidden="true">
                <span
                  className="operations-bar"
                  style={{ height: `${(count / ceiling) * 100}%` }}
                />
              </span>
              <span className="operations-tick" aria-hidden="true">
                {label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
