import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK } from '../../api/mockData';
import { StatCard, Card, CardHeader, Badge, StatusBadge, Button, Table } from '../../components/ui';
import { PageHeader } from '../../components/layout';

function MiniBar({ values, months, color = '#E8420A' }) {
  const max = Math.max(...values);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 100 }}>
      {values.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <div style={{ width: '100%', borderRadius: '2px 2px 0 0', background: i === values.length - 1 ? color : color + '80', height: `${Math.round(v / max * 100)}%`, minHeight: 3 }} />
          <div style={{ fontSize: 9, color: '#9090A8' }}>{months[i]}</div>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const d = MOCK.dashStats;

  const today = [
    { label: 'Orders placed', value: '247', icon: 'ti-package', color: '#1A56DB' },
    { label: 'Revenue', value: '₹18,420', icon: 'ti-currency-rupee', color: '#1E9E4F' },
    { label: 'Active bookings', value: '34', icon: 'ti-calendar', color: '#7C3AED' },
    { label: 'Cancelled', value: '8', icon: 'ti-x', color: '#EF4444' },
    { label: 'Professionals active', value: '12', icon: 'ti-hard-hat', color: '#F59E0B' },
    { label: 'Pending approvals', value: '3', icon: 'ti-clock', color: '#E8420A' },
  ];

  const orderCols = [
    { header: 'Order', key: 'id', render: r => <span style={{ color: '#1A56DB', fontWeight: 500 }}>{r.id}</span> },
    { header: 'Customer', render: r => <div><div style={{ fontWeight: 500 }}>{r.user}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{r.phone}</div></div> },
    { header: 'Items', key: 'items', style: { color: '#4A4A68', maxWidth: 160 } },
    { header: 'Total', render: r => <span style={{ fontWeight: 500 }}>₹{r.total}</span> },
    { header: 'Payment', render: r => <Badge color="blue">{r.payment}</Badge> },
    { header: 'Status', render: r => <StatusBadge status={r.status} /> },
    { header: 'Time', key: 'time', style: { color: '#9090A8', fontSize: 11 } },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening today."
        action={
          <div style={{ display: 'flex', gap: 8 }}>
            <Button size="sm"><i className="ti ti-download" aria-hidden="true" /> Export</Button>
            <Button size="sm" variant="primary"><i className="ti ti-refresh" aria-hidden="true" /> Refresh</Button>
          </div>
        }
      />

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <StatCard label="Total Revenue" value={`₹${(d.totalRevenue/1000).toFixed(0)}K`} sub={`↑ ${d.revenueGrowth}% vs last month`} subColor="#1E9E4F" icon="ti-currency-rupee" iconBg="#E8F8EF" />
        <StatCard label="Orders Today" value={d.ordersToday} sub={`↑ ${d.ordersGrowth}% from yesterday`} subColor="#1E9E4F" icon="ti-package" iconBg="#EEF4FF" />
        <StatCard label="Active Bookings" value={d.activeBookings} sub="12 in progress now" subColor="#F59E0B" icon="ti-calendar" iconBg="#FFF8E1" />
        <StatCard label="New Users" value={d.newUsers.toLocaleString()} sub="This month" icon="ti-users" iconBg="#F5F3FF" />
      </div>

      {/* Alert for pending actions */}
      {d.pendingVendors > 0 && (
        <div style={{ background: '#FFF8E1', border: '0.5px solid #F59E0B', borderRadius: 10, padding: '10px 14px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <i className="ti ti-alert-triangle" style={{ color: '#F59E0B', fontSize: 16 }} aria-hidden="true" />
          <span style={{ fontSize: 13, color: '#633806' }}><strong>{d.pendingVendors} vendors</strong> and <strong>{d.pendingDelivery + d.pendingServicePersons} service persons</strong> awaiting approval</span>
          <Button size="sm" style={{ marginLeft: 'auto' }} onClick={() => navigate('/admin/vendors')}>Review</Button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        {/* Revenue chart */}
        <Card>
          <CardHeader title="Revenue — last 12 months" subtitle="Monthly gross revenue (₹ in thousands)" />
          <MiniBar values={d.revenueByMonth} months={d.months} />
        </Card>

        {/* Today summary */}
        <Card>
          <CardHeader title="Today at a glance" />
          {today.map((t, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: i < today.length - 1 ? '0.5px solid #F0F1F8' : 'none' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#4A4A68', fontSize: 12 }}>
                <i className={`ti ${t.icon}`} style={{ color: t.color, fontSize: 15 }} aria-hidden="true" />
                {t.label}
              </span>
              <span style={{ fontWeight: 500, fontSize: 14, color: t.color }}>{t.value}</span>
            </div>
          ))}
        </Card>
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Pending Vendors', count: 3, color: '#F59E0B', icon: 'ti-building-store', path: '/admin/vendors' },
          { label: 'Pending Delivery', count: 2, color: '#1A56DB', icon: 'ti-bike', path: '/admin/delivery-boys' },
          { label: 'Pending Service Persons', count: 1, color: '#7C3AED', icon: 'ti-hard-hat', path: '/admin/service-persons' },
          { label: 'Unallocated Bookings', count: 2, color: '#E8420A', icon: 'ti-calendar', path: '/admin/bookings' },
        ].map((q, i) => (
          <div key={i} onClick={() => navigate(q.path)} style={{ background: '#fff', border: '0.5px solid #E5E7F0', borderRadius: 10, padding: '12px 14px', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = q.color}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#E5E7F0'}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <i className={`ti ${q.icon}`} style={{ fontSize: 18, color: q.color }} aria-hidden="true" />
              <span style={{ fontSize: 22, fontWeight: 500, color: q.color }}>{q.count}</span>
            </div>
            <div style={{ fontSize: 12, color: '#4A4A68' }}>{q.label}</div>
          </div>
        ))}
      </div>

      {/* Recent orders table */}
      <Card>
        <CardHeader
          title="Recent orders"
          subtitle="Last 5 orders across all vendors"
          action={<Button size="sm" onClick={() => navigate('/admin/orders')}>View all <i className="ti ti-arrow-right" aria-hidden="true" /></Button>}
        />
        <Table columns={orderCols} data={d.recentOrders} />
      </Card>
    </div>
  );
}
