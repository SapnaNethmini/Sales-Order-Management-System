import React from 'react';

const fmt = (n) => Number(n || 0).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function LineItemsTable({ lines, items, onUpdateLine, onAddLine, onRemoveLine }) {
  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid #dbeafe', overflow: 'hidden', marginBottom: 20, boxShadow: '0 1px 8px rgba(15,39,68,0.05)' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
          <thead>
            <tr style={{ background: '#1a3a6b' }}>
              {['Item Code','Description','Note','Qty','Price','Tax %','Excl. Amt','Tax Amt','Incl. Amt',''].map(h => (
                <th key={h} style={{ padding: '10px 8px', textAlign: 'left', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#bfdbfe', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((line, idx) => (
              <tr key={line._key} style={{ borderBottom: '1px solid #dbeafe', background: idx % 2 === 1 ? '#f8faff' : 'white' }}>
                {/* Item Code */}
                <td style={{ padding: '6px 4px', minWidth: 110 }}>
                  <select className="cell-select" value={line.itemCode || ''} onChange={e => onUpdateLine(line._key, 'itemCode', e.target.value)}>
                    <option value="">Select...</option>
                    {items.map(i => <option key={i.itemCode} value={i.itemCode}>{i.itemCode}</option>)}
                  </select>
                </td>
                {/* Description */}
                <td style={{ padding: '6px 4px', minWidth: 160 }}>
                  <select className="cell-select" value={line.description || ''} onChange={e => onUpdateLine(line._key, 'description', e.target.value)}>
                    <option value="">Select...</option>
                    {items.map(i => <option key={i.itemCode} value={i.description}>{i.description}</option>)}
                  </select>
                </td>
                {/* Note */}
                <td style={{ padding: '6px 4px', minWidth: 100 }}>
                  <input className="cell-input" value={line.note || ''} onChange={e => onUpdateLine(line._key, 'note', e.target.value)} />
                </td>
                {/* Qty */}
                <td style={{ padding: '6px 4px', minWidth: 65 }}>
                  <input className="cell-input" type="number" min="0" value={line.quantity || ''} onChange={e => onUpdateLine(line._key, 'quantity', e.target.value)} />
                </td>
                {/* Price */}
                <td style={{ padding: '6px 4px', minWidth: 80 }}>
                  <input className="cell-input" type="number" min="0" step="0.01" value={line.price || ''} onChange={e => onUpdateLine(line._key, 'price', e.target.value)} />
                </td>
                {/* Tax */}
                <td style={{ padding: '6px 4px', minWidth: 60 }}>
                  <input className="cell-input" type="number" min="0" value={line.taxRate ?? 10} onChange={e => onUpdateLine(line._key, 'taxRate', e.target.value)} />
                </td>
                {/* Calculated */}
                <td style={{ padding: '6px 4px', minWidth: 90 }}>
                  <input className="cell-input" readOnly value={line.exclAmount ? fmt(line.exclAmount) : ''} style={{ color: '#64748b', fontWeight: 600 }} />
                </td>
                <td style={{ padding: '6px 4px', minWidth: 85 }}>
                  <input className="cell-input" readOnly value={line.taxAmount ? fmt(line.taxAmount) : ''} style={{ color: '#64748b', fontWeight: 600 }} />
                </td>
                <td style={{ padding: '6px 4px', minWidth: 90 }}>
                  <input className="cell-input" readOnly value={line.inclAmount ? fmt(line.inclAmount) : ''} style={{ color: '#0f2744', fontWeight: 700 }} />
                </td>
                {/* Delete */}
                <td style={{ padding: '6px 4px', width: 36 }}>
                  {lines.length > 1 && (
                    <button onClick={() => onRemoveLine(line._key)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px 8px', borderRadius: 5, fontSize: 14 }}>
                      ✕
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Add Row */}
      <div style={{ padding: '8px 12px' }} className="no-print">
        <button onClick={onAddLine} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: '#eff6ff', color: '#2563eb', border: '1.5px dashed #2563eb', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
          + Add Line Item
        </button>
      </div>
    </div>
  );
}
