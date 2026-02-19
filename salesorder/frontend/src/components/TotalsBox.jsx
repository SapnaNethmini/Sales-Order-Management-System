import React from 'react';

const fmt = (n) => Number(n || 0).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function TotalsBox({ totalExcl, totalTax, totalIncl }) {
  const rows = [
    { label: 'Total Excl. Tax', value: totalExcl },
    { label: 'Total Tax',       value: totalTax },
    { label: 'Total Incl. Tax', value: totalIncl, bold: true },
  ];
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
      <div style={{ background: 'white', border: '1.5px solid #dbeafe', borderRadius: 12, padding: '16px 24px', minWidth: 290, boxShadow: '0 1px 8px rgba(15,39,68,0.05)' }}>
        {rows.map((r, i) => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < 2 ? '1px solid #dbeafe' : 'none', marginTop: r.bold ? 4 : 0 }}>
            <span style={{ color: '#64748b', fontWeight: 500, fontSize: r.bold ? 14 : 13 }}>{r.label}</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontWeight: r.bold ? 700 : 600, color: r.bold ? '#0f2744' : '#1a3a6b', fontSize: r.bold ? 15 : 13 }}>
              $ {fmt(r.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
