import React from 'react';

// ─── TopBar ──────────────────────────────────────────────────────────────────
export function TopBar({ title }) {
  return (
    <div className="topbar no-print" style={{
      background: '#0f2744', color: 'white', height: 52,
      display: 'flex', alignItems: 'center', padding: '0 28px', gap: 12,
      position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 2px 12px rgba(15,39,68,0.25)'
    }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
      </div>
      <div style={{ flex: 1, textAlign: 'center', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#bfdbfe' }}>
        {title}
      </div>
    </div>
  );
}

// ─── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    borderRadius: 8, fontFamily: 'DM Sans, sans-serif', fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer', border: 'none',
    transition: 'all 0.15s', opacity: disabled ? 0.6 : 1,
    padding: size === 'sm' ? '5px 12px' : '8px 18px',
    fontSize: size === 'sm' ? 12 : 13,
  };
  const variants = {
    primary: { background: '#2563eb', color: 'white', boxShadow: '0 2px 8px rgba(37,99,235,0.3)' },
    navy:    { background: '#0f2744', color: 'white' },
    ghost:   { background: 'transparent', color: '#2563eb', border: '1.5px solid #2563eb' },
    success: { background: '#10b981', color: 'white', boxShadow: '0 2px 8px rgba(16,185,129,0.3)' },
    danger:  { background: 'transparent', color: '#ef4444', border: '1.5px solid #ef4444' },
  };
  return (
    <button type={type} style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

// ─── FieldRow ────────────────────────────────────────────────────────────────
export function FieldRow({ label, children, alignTop }) {
  return (
    <div style={{ display: 'flex', alignItems: alignTop ? 'flex-start' : 'center', marginBottom: 10, gap: 10 }}>
      <label style={{ width: 110, flexShrink: 0, fontSize: 12, fontWeight: 500, color: '#64748b', paddingTop: alignTop ? 8 : 0 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

// ─── FieldInput ──────────────────────────────────────────────────────────────
export function FieldInput({ value, onChange, type = 'text', disabled, rows }) {
  const style = {
    flex: 1, padding: '7px 10px', border: '1.5px solid #cbd5e1',
    borderRadius: 7, fontFamily: 'DM Sans, sans-serif', fontSize: 13,
    color: '#1e293b', background: disabled ? '#eff6ff' : 'white',
    outline: 'none', transition: 'border-color 0.15s',
    resize: rows ? 'vertical' : undefined,
  };
  if (rows) return <textarea style={{ ...style, minHeight: 72 }} value={value} onChange={onChange} rows={rows} />;
  return <input style={style} type={type} value={value} onChange={onChange} disabled={disabled} />;
}

// ─── FormSection ─────────────────────────────────────────────────────────────
export function FormSection({ title, children }) {
  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid #dbeafe', padding: 20, boxShadow: '0 1px 8px rgba(15,39,68,0.05)' }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2563eb', marginBottom: 16, paddingBottom: 10, borderBottom: '1.5px solid #dbeafe' }}>
        {title}
      </div>
      {children}
    </div>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children }) {
  return (
    <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid #dbeafe', overflow: 'hidden', boxShadow: '0 2px 16px rgba(15,39,68,0.07)' }}>
      {children}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ children }) {
  return (
    <span style={{ display: 'inline-block', padding: '3px 9px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: '#bfdbfe', color: '#1a3a6b' }}>
      {children}
    </span>
  );
}
