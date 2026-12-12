import React, { useState } from 'react';

// Barras horizontales de una sola serie (un solo tono, sin leyenda).
// rows: [{ key, label, value, valueLabel, tooltip: [[k, v], ...] }]
export function BarChart({ rows, ariaLabel }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <div className="barchart" role="img" aria-label={ariaLabel}>
      {rows.map((r) => (
        <div
          key={r.key}
          className={`bar-row ${hover === r.key ? 'hover' : ''}`}
          onMouseEnter={() => setHover(r.key)}
          onMouseLeave={() => setHover(null)}
          onFocus={() => setHover(r.key)}
          onBlur={() => setHover(null)}
          tabIndex={0}
        >
          <span className="bar-label">{r.label}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
          <span className="bar-value">{r.valueLabel}</span>
          {hover === r.key && r.tooltip && (
            <div className="tooltip" role="tooltip">
              <strong>{r.label}</strong>
              {r.tooltip.map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
