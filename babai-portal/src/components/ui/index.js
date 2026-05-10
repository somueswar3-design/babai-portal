import React, { useState } from 'react';

// ── BADGE ────────────────────────────────────────────────────
export function Badge({ children, color = 'gray' }) {
  const colors = {
    green:  { bg: '#E8F8EF', text: '#085041' },
    orange: { bg: '#FFF0EB', text: '#C2340A' },
    blue:   { bg: '#EEF4FF', text: '#0C447C' },
    purple: { bg: '#F5F3FF', text: '#3C3489' },
    amber:  { bg: '#FFF8E1', text: '#633806' },
    red:    { bg: '#FFF0F0', text: '#991B1B' },
    gray:   { bg: '#F5F5F5', text: '#6B7280' },
    pink:   { bg: '#FDF2F8', text: '#9D174D' },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{
      background: c.bg, color: c.text,
      padding: '2px 9px', borderRadius: 20,
      fontSize: 11, fontWeight: 500,
      display: 'inline-block', whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    Delivered: 'green', COMPLETED: 'green', ACTIVE: 'green', APPROVED: 'green',
    'Out for Delivery': 'amber', Processing: 'amber', IN_PROGRESS: 'amber', ON_THE_WAY: 'amber',
    ASSIGNED: 'blue', CONFIRMED: 'blue',
    Cancelled: 'red', CANCELLED: 'red', SUSPENDED: 'red', Blocked: 'red', INACTIVE: 'red',
    PENDING: 'gray', PENDING_PAYMENT: 'gray', RESCHEDULED: 'purple',
  };
  return <Badge color={map[status] || 'gray'}>{status?.replace(/_/g, ' ')}</Badge>;
}

// ── CARD ─────────────────────────────────────────────────────
export function Card({ children, style, className }) {
  return (
    <div style={{
      background: '#fff', border: '0.5px solid #E5E7F0',
      borderRadius: 12, padding: 16, ...style,
    }} className={className}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
      <div>
        <div style={{ fontWeight: 500, fontSize: 14, color: '#1A1A2E' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: '#9090A8', marginTop: 2 }}>{subtitle}</div>}
      </div>
      {action}
    </div>
  );
}

// ── STAT CARD ────────────────────────────────────────────────
export function StatCard({ label, value, sub, subColor, icon, iconBg }) {
  return (
    <div style={{ background: '#F8F9FD', borderRadius: 10, padding: '12px 14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ fontSize: 12, color: '#9090A8' }}>{label}</div>
        {icon && (
          <div style={{ width: 32, height: 32, borderRadius: 8, background: iconBg || '#FFF0EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className={`ti ${icon}`} style={{ fontSize: 16, color: '#E8420A' }} aria-hidden="true" />
          </div>
        )}
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: '#1A1A2E', letterSpacing: '-0.5px', marginBottom: 4 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: subColor || '#9090A8' }}>{sub}</div>}
    </div>
  );
}

// ── BUTTON ───────────────────────────────────────────────────
export function Button({ children, onClick, variant = 'default', size = 'md', style, disabled, type = 'button' }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    fontFamily: 'inherit', fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer',
    border: '0.5px solid', borderRadius: 8, opacity: disabled ? 0.6 : 1,
    transition: 'background .12s',
  };
  const sizes = { sm: { padding: '4px 10px', fontSize: 12 }, md: { padding: '7px 14px', fontSize: 13 }, lg: { padding: '10px 20px', fontSize: 14 } };
  const variants = {
    default: { background: '#F8F9FD', borderColor: '#D0D3E8', color: '#1A1A2E' },
    primary: { background: '#E8420A', borderColor: '#C2340A', color: '#fff' },
    success: { background: '#E8F8EF', borderColor: '#1E9E4F', color: '#085041' },
    danger:  { background: '#FFF0F0', borderColor: '#EF4444', color: '#991B1B' },
    ghost:   { background: 'transparent', borderColor: 'transparent', color: '#4A4A68' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

// ── INPUT ────────────────────────────────────────────────────
export function Input({ label, id, error, ...props }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && <label htmlFor={id} style={{ display: 'block', fontSize: 11, fontWeight: 500, color: '#4A4A68', marginBottom: 4 }}>{label}</label>}
      <input id={id} {...props} style={{
        width: '100%', padding: '7px 10px', fontSize: 12, color: '#1A1A2E',
        background: '#F8F9FD', border: `0.5px solid ${error ? '#EF4444' : '#D0D3E8'}`,
        borderRadius: 8, outline: 'none', fontFamily: 'inherit', ...props.style,
      }} />
      {error && <div style={{ fontSize: 11, color: '#EF4444', marginTop: 3 }}>{error}</div>}
    </div>
  );
}

// ── SELECT ───────────────────────────────────────────────────
export function Select({ label, id, children, ...props }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && <label htmlFor={id} style={{ display: 'block', fontSize: 11, fontWeight: 500, color: '#4A4A68', marginBottom: 4 }}>{label}</label>}
      <select id={id} {...props} style={{
        width: '100%', padding: '7px 10px', fontSize: 12, color: '#1A1A2E',
        background: '#F8F9FD', border: '0.5px solid #D0D3E8',
        borderRadius: 8, outline: 'none', fontFamily: 'inherit', cursor: 'pointer', ...props.style,
      }}>
        {children}
      </select>
    </div>
  );
}

// ── TOGGLE ───────────────────────────────────────────────────
export function Toggle({ checked, onChange }) {
  return (
    <div onClick={() => onChange(!checked)} style={{
      width: 36, height: 20, borderRadius: 10, cursor: 'pointer', position: 'relative',
      background: checked ? '#1E9E4F' : '#D0D3E8', transition: 'background .2s', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 3,
        left: checked ? 19 : 3, width: 14, height: 14,
        borderRadius: '50%', background: '#fff',
        transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,.2)',
      }} />
    </div>
  );
}

// ── MODAL ────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = 480 }) {
  if (!open) return null;
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)',
      zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: '#fff', borderRadius: 12, border: '0.5px solid #D0D3E8',
        padding: 20, width, maxHeight: '88vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 500, fontSize: 15 }}>{title}</div>
          <button onClick={onClose} style={{ background: '#F8F9FD', border: '0.5px solid #E5E7F0', borderRadius: 6, width: 26, height: 26, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="ti ti-x" style={{ fontSize: 14 }} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── TABLE ────────────────────────────────────────────────────
export function Table({ columns, data, emptyText = 'No data found' }) {
  return (
    <div style={{ border: '0.5px solid #E5E7F0', borderRadius: 12, overflow: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: '#fff', minWidth: 600 }}>
        <thead>
          <tr style={{ background: '#F8F9FD' }}>
            {columns.map((col, i) => (
              <th key={i} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: '#9090A8', whiteSpace: 'nowrap', borderBottom: '0.5px solid #E5E7F0' }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr><td colSpan={columns.length} style={{ padding: 32, textAlign: 'center', color: '#9090A8', fontSize: 13 }}>{emptyText}</td></tr>
          ) : data.map((row, ri) => (
            <tr key={ri} style={{ borderTop: '0.5px solid #F0F1F8' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FAFBFF'}
              onMouseLeave={e => e.currentTarget.style.background = ''}>
              {columns.map((col, ci) => (
                <td key={ci} style={{ padding: '9px 12px', color: '#1A1A2E', verticalAlign: 'middle', ...col.style }}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── FILTER TABS ──────────────────────────────────────────────
export function FilterTabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {tabs.map(tab => (
        <button key={tab} onClick={() => onChange(tab)} style={{
          padding: '5px 13px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
          border: `0.5px solid ${active === tab ? '#E8420A' : '#E5E7F0'}`,
          background: active === tab ? '#FFF0EB' : '#F8F9FD',
          color: active === tab ? '#C2340A' : '#4A4A68',
          fontWeight: active === tab ? 500 : 400,
        }}>
          {tab}
        </button>
      ))}
    </div>
  );
}

// ── SEARCH BOX ───────────────────────────────────────────────
export function SearchBox({ value, onChange, placeholder = 'Search…', width = 220 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#F8F9FD', border: '0.5px solid #D0D3E8', borderRadius: 8, padding: '6px 10px', width }}>
      <i className="ti ti-search" style={{ fontSize: 14, color: '#9090A8' }} aria-hidden="true" />
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 12, color: '#1A1A2E', fontFamily: 'inherit', width: '100%' }} />
    </div>
  );
}

// ── ALERT ────────────────────────────────────────────────────
export function Alert({ type = 'info', children }) {
  const styles = {
    info:    { bg: '#EEF4FF', border: '#1A56DB', text: '#0C447C' },
    success: { bg: '#E8F8EF', border: '#1E9E4F', text: '#085041' },
    warning: { bg: '#FFF8E1', border: '#F59E0B', text: '#633806' },
    danger:  { bg: '#FFF0F0', border: '#EF4444', text: '#991B1B' },
  };
  const s = styles[type];
  return (
    <div style={{ background: s.bg, borderLeft: `3px solid ${s.border}`, color: s.text, padding: '9px 12px', borderRadius: '0 8px 8px 0', fontSize: 12, marginBottom: 12 }}>
      {children}
    </div>
  );
}

// ── TOAST (simple) ───────────────────────────────────────────
export function useToast() {
  const [toasts, setToasts] = useState([]);
  const toast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };
  const ToastContainer = () => (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 500,
          background: t.type === 'success' ? '#E8F8EF' : t.type === 'error' ? '#FFF0F0' : '#EEF4FF',
          color: t.type === 'success' ? '#085041' : t.type === 'error' ? '#991B1B' : '#0C447C',
          border: `0.5px solid ${t.type === 'success' ? '#1E9E4F' : t.type === 'error' ? '#EF4444' : '#1A56DB'}`,
          boxShadow: '0 2px 12px rgba(0,0,0,.1)',
        }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
  return { toast, ToastContainer };
}

// ── CONFIRM DIALOG ───────────────────────────────────────────
export function ConfirmDialog({ open, title, message, onConfirm, onCancel, danger }) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 24, width: 380, border: '0.5px solid #D0D3E8' }}>
        <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 8 }}>{title}</div>
        <div style={{ fontSize: 13, color: '#4A4A68', marginBottom: 20, lineHeight: 1.5 }}>{message}</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button onClick={onConfirm} variant={danger ? 'danger' : 'primary'}>Confirm</Button>
        </div>
      </div>
    </div>
  );
}

// ── FORM ROW ─────────────────────────────────────────────────
export function FormRow({ children, cols = 2 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10 }}>
      {children}
    </div>
  );
}
