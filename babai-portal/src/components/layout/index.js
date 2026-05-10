import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { group: 'Main' },
  { path: '/admin/dashboard',       label: 'Dashboard',        icon: 'ti-layout-dashboard' },
  { path: '/admin/orders',          label: 'Orders',           icon: 'ti-package',         badge: '247' },
  { path: '/admin/bookings',        label: 'Bookings',         icon: 'ti-calendar',        badge: '89' },
  { group: 'Catalogue' },
  { path: '/admin/categories',      label: 'Categories',       icon: 'ti-category' },
  { path: '/admin/products',        label: 'Products',         icon: 'ti-shopping-cart' },
  { path: '/admin/services',        label: 'Services',         icon: 'ti-tool' },
  { path: '/admin/service-packs',   label: 'Service Packs',    icon: 'ti-packages' },
  { group: 'People' },
  { path: '/admin/vendors',         label: 'Vendors',          icon: 'ti-building-store',  badgeKey: 'pendingVendors' },
  { path: '/admin/users',           label: 'Users',            icon: 'ti-users' },
  { path: '/admin/delivery-boys',   label: 'Delivery Boys',    icon: 'ti-bike' },
  { path: '/admin/service-persons', label: 'Service Persons',  icon: 'ti-hard-hat' },
  { group: 'Marketing' },
  { path: '/admin/offers',          label: 'Offers',           icon: 'ti-gift' },
  { path: '/admin/promo-codes',     label: 'Promo Codes',      icon: 'ti-ticket' },
  { path: '/admin/vendor-plans',    label: 'Vendor Plans',     icon: 'ti-crown' },
  { group: 'System' },
  { path: '/admin/pincodes',        label: 'Pincodes',         icon: 'ti-map-pin' },
  { path: '/admin/translations',    label: 'Translations',     icon: 'ti-world' },
  { path: '/admin/admin-users',     label: 'Admin Users',      icon: 'ti-shield' },
  { path: '/admin/audit-logs',      label: 'Audit Logs',       icon: 'ti-file-text' },
  { path: '/admin/settings',        label: 'Settings',         icon: 'ti-settings' },
];

const VENDOR_NAV = [
  { group: 'Overview' },
  { path: '/vendor/dashboard',      label: 'Dashboard',        icon: 'ti-layout-dashboard' },
  { path: '/vendor/orders',         label: 'My Orders',        icon: 'ti-package' },
  { group: 'Catalogue' },
  { path: '/vendor/products',       label: 'Products',         icon: 'ti-shopping-cart' },
  { path: '/vendor/offers',         label: 'Offers',           icon: 'ti-gift' },
  { group: 'Team' },
  { path: '/vendor/delivery-boys',  label: 'Delivery Boys',    icon: 'ti-bike' },
  { path: '/vendor/team',           label: 'Team Members',     icon: 'ti-users' },
  { group: 'Finance' },
  { path: '/vendor/payouts',        label: 'Payouts',          icon: 'ti-currency-rupee' },
  { path: '/vendor/subscription',   label: 'Subscription',     icon: 'ti-crown' },
  { group: 'Account' },
  { path: '/vendor/profile',        label: 'Business Profile', icon: 'ti-building-store' },
  { path: '/vendor/bank',           label: 'Bank Details',     icon: 'ti-credit-card' },
];

export function AppShell({ children }) {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const nav = role === 'vendor' ? VENDOR_NAV : ADMIN_NAV;
  const sideW = collapsed ? 56 : 220;

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#F4F5FA' }}>
      {/* SIDEBAR */}
      <aside style={{
        width: sideW, background: '#fff', borderRight: '0.5px solid #E5E7F0',
        display: 'flex', flexDirection: 'column', flexShrink: 0,
        transition: 'width .2s', overflow: 'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding: '12px 14px', borderBottom: '0.5px solid #E5E7F0', display: 'flex', alignItems: 'center', gap: 9, minHeight: 52 }}>
          <div style={{ width: 28, height: 28, background: '#E8420A', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <i className="ti ti-building-store" style={{ color: '#fff', fontSize: 15 }} aria-hidden="true" />
          </div>
          {!collapsed && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#1A1A2E', lineHeight: 1.2 }}>Babai Bazaar</div>
              <div style={{ fontSize: 10, color: '#9090A8' }}>{role === 'vendor' ? 'Vendor Portal' : 'Admin Panel'}</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          {nav.map((item, i) => {
            if (item.group) {
              return !collapsed ? (
                <div key={i} style={{ fontSize: 10, fontWeight: 500, color: '#9090A8', padding: '10px 16px 4px', letterSpacing: '.6px', textTransform: 'uppercase' }}>
                  {item.group}
                </div>
              ) : <div key={i} style={{ height: 12 }} />;
            }
            const active = isActive(item.path);
            return (
              <div key={i} onClick={() => navigate(item.path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 9,
                  padding: '7px 12px', margin: '1px 6px', borderRadius: 8,
                  cursor: 'pointer', color: active ? '#C2340A' : '#4A4A68',
                  background: active ? '#FFF0EB' : 'transparent',
                  fontWeight: active ? 500 : 400, fontSize: 13,
                  transition: 'background .12s, color .12s',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#F4F5FA'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = ''; }}>
                <i className={`ti ${item.icon}`} style={{ fontSize: 16, flexShrink: 0 }} aria-hidden="true" />
                {!collapsed && (
                  <>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span style={{ background: '#E8420A', color: '#fff', fontSize: 10, fontWeight: 500, padding: '1px 6px', borderRadius: 10 }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: 10, borderTop: '0.5px solid #E5E7F0' }}>
          {!collapsed && user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, background: '#F8F9FD', borderRadius: 8, marginBottom: 6 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFF0EB', color: '#C2340A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, flexShrink: 0 }}>
                {user.name?.split(' ').map(w => w[0]).join('').slice(0,2)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: '#1A1A2E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
                <div style={{ fontSize: 10, color: '#9090A8' }}>{user.role}</div>
              </div>
            </div>
          )}
          <div onClick={() => setCollapsed(c => !c)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 8, padding: '6px 8px', cursor: 'pointer', borderRadius: 8, color: '#9090A8', fontSize: 12 }}
            onMouseEnter={e => e.currentTarget.style.background = '#F4F5FA'}
            onMouseLeave={e => e.currentTarget.style.background = ''}>
            <i className={`ti ${collapsed ? 'ti-layout-sidebar-right' : 'ti-layout-sidebar'}`} style={{ fontSize: 16 }} aria-hidden="true" />
            {!collapsed && 'Collapse'}
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Topbar */}
        <header style={{ height: 52, background: '#fff', borderBottom: '0.5px solid #E5E7F0', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, flexShrink: 0 }}>
          <div style={{ flex: 1 }} />
          <TopBarBtn icon="ti-bell" badge />
          <TopBarBtn icon="ti-help-circle" />
          <div style={{ width: 1, height: 24, background: '#E5E7F0' }} />
          <div onClick={() => { if (window.confirm('Sign out?')) logout(); navigate('/login'); }}
            style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', padding: '4px 8px', borderRadius: 8 }}
            onMouseEnter={e => e.currentTarget.style.background = '#F4F5FA'}
            onMouseLeave={e => e.currentTarget.style.background = ''}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFF0EB', color: '#C2340A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500 }}>
              {user?.name?.split(' ').map(w => w[0]).join('').slice(0,2) || 'A'}
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#1A1A2E' }}>{user?.name || 'Admin'}</span>
            <i className="ti ti-chevron-down" style={{ fontSize: 14, color: '#9090A8' }} aria-hidden="true" />
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          {children}
        </main>
      </div>
    </div>
  );
}

function TopBarBtn({ icon, badge }) {
  return (
    <div style={{ width: 32, height: 32, border: '0.5px solid #E5E7F0', background: '#F8F9FD', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', color: '#4A4A68' }}>
      <i className={`ti ${icon}`} style={{ fontSize: 16 }} aria-hidden="true" />
      {badge && <span style={{ position: 'absolute', top: 5, right: 5, width: 7, height: 7, background: '#E8420A', borderRadius: '50%', border: '1.5px solid #fff' }} />}
    </div>
  );
}

// ── PAGE HEADER ──────────────────────────────────────────────
export function PageHeader({ title, subtitle, action, breadcrumb }) {
  return (
    <div style={{ marginBottom: 20 }}>
      {breadcrumb && <div style={{ fontSize: 11, color: '#9090A8', marginBottom: 4 }}>{breadcrumb}</div>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 500, color: '#1A1A2E', margin: 0 }}>{title}</h1>
          {subtitle && <div style={{ fontSize: 13, color: '#9090A8', marginTop: 3 }}>{subtitle}</div>}
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
}
