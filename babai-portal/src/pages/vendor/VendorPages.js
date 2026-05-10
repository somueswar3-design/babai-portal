import React, { useState } from 'react';
import { MOCK } from '../../api/mockData';
import { Card, CardHeader, StatCard, Table, StatusBadge, Badge, Button, FilterTabs, SearchBox, Modal, Input, Select, FormRow, Toggle, useToast, Alert } from '../../components/ui';
import { PageHeader } from '../../components/layout';

const myVendor = MOCK.vendors[0]; // Fresh Greens Store

// ═══════════════ VENDOR DASHBOARD ════════════════════════════
export function VendorDashboard() {
  const today = MOCK.orders.filter(o => o.vendor === 'Fresh Greens');
  const completedBookings = MOCK.bookings.filter(b => b.status === 'COMPLETED').length;
  const pendingOrders = today.filter(o => o.status === 'Processing').length;
  const revenue = today.reduce((sum, o) => sum + o.total, 0);

  const recentCols = [
    { header: 'Order', render: r => <span style={{ color: '#1A56DB', fontWeight: 500 }}>{r.id}</span> },
    { header: 'Customer', key: 'user' },
    { header: 'Items', key: 'items', style: { fontSize: 12 } },
    { header: 'Total', render: r => <span style={{ fontWeight: 500 }}>₹{r.total}</span> },
    { header: 'Status', render: r => <StatusBadge status={r.status} /> },
    { header: 'Time', key: 'time', style: { fontSize: 11, color: '#9090A8' } },
  ];

  return (
    <div>
      <PageHeader title={`${myVendor.businessName}`} subtitle={`${myVendor.plan} Plan · ${myVendor.city}`}
        action={<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#9090A8' }}>Store Status:</span>
          <Badge color={myVendor.isOpen ? 'green' : 'red'}>{myVendor.isOpen ? 'Open' : 'Closed'}</Badge>
        </div>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 14 }}>
        <StatCard label="Today's Revenue" value={`₹${revenue}`} sub="Last 24 hours" icon="ti-currency-rupee" iconBg="#E8F8EF" />
        <StatCard label="Orders" value={today.length} sub={`${pendingOrders} pending`} icon="ti-package" iconBg="#EEF4FF" />
        <StatCard label="My Rating" value={`⭐ ${myVendor.rating}`} sub="Based on all reviews" icon="ti-star" iconBg="#FFF8E1" />
        <StatCard label="Total Earnings" value={myVendor.revenue} sub="All time" icon="ti-trending-up" iconBg="#F5F3FF" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, marginBottom: 14 }}>
        <Card>
          <CardHeader title="My recent orders" subtitle={`GET /api/vendors/my/orders`} />
          <Table columns={recentCols} data={today} />
        </Card>
        <Card>
          <CardHeader title="Subscription" />
          <div style={{ padding: '12px 0' }}>
            {MOCK.plans.map(p => {
              const active = p.name === 'Pro';
              return (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', borderRadius: 8, marginBottom: 6, background: active ? '#FFF0EB' : '#F8F9FD', border: active ? '0.5px solid #E8420A' : '0.5px solid transparent' }}>
                  <span style={{ fontSize: 12, fontWeight: active ? 500 : 400, color: active ? '#C2340A' : '#4A4A68' }}>{p.emoji} {p.name}</span>
                  <span style={{ fontSize: 12, color: active ? '#E8420A' : '#9090A8' }}>{active ? 'Current' : p.price === 0 ? 'Free' : `₹${p.price}/mo`}</span>
                </div>
              );
            })}
            <Button variant="primary" size="sm" style={{ width: '100%', marginTop: 8 }}>Upgrade Plan</Button>
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'Commission Rate', value: '10%', sub: 'Pro plan', color: '#1E9E4F', icon: 'ti-percent' },
          { label: 'Products Listed', value: MOCK.products.filter(p => p.vendor === 'Fresh Greens').length, sub: `of 500 allowed`, color: '#1A56DB', icon: 'ti-shopping-cart' },
          { label: 'Active Delivery Boys', value: MOCK.deliveryBoys.filter(d => d.status === 'ACTIVE').length, sub: 'online now', color: '#7C3AED', icon: 'ti-bike' },
        ].map(s => (
          <div key={s.label} style={{ background: '#F8F9FD', borderRadius: 10, padding: 14 }}>
            <i className={`ti ${s.icon}`} style={{ fontSize: 20, color: s.color, marginBottom: 6, display: 'block' }} aria-hidden="true" />
            <div style={{ fontSize: 22, fontWeight: 500 }}>{s.value}</div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: '#9090A8' }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════ VENDOR ORDERS ════════════════════════════════
export function VendorOrders() {
  const [orders, setOrders] = useState(MOCK.orders.filter(o => o.vendor === 'Fresh Greens'));
  const [filter, setFilter] = useState('All');
  const [detail, setDetail] = useState(null);
  const { toast, ToastContainer } = useToast();

  const tabs = ['All', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  const updateStatus = (id, status) => { setOrders(orders.map(o => o.id === id ? { ...o, status } : o)); toast(`Order updated`); setDetail(null); };

  const cols = [
    { header: 'Order', render: r => <span style={{ color: '#1A56DB', fontWeight: 500, cursor: 'pointer' }} onClick={() => setDetail(r)}>{r.id}</span> },
    { header: 'Customer', render: r => <div><div style={{ fontWeight: 500 }}>{r.user}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{r.phone}</div></div> },
    { header: 'Items', key: 'items', style: { fontSize: 12 } },
    { header: 'Total', render: r => <span style={{ fontWeight: 500 }}>₹{r.total}</span> },
    { header: 'Delivery Boy', render: r => r.deliveryBoy ? <Badge color="blue">{r.deliveryBoy}</Badge> : <Badge color="gray">Unassigned</Badge> },
    { header: 'Status', render: r => <StatusBadge status={r.status} /> },
    { header: 'Actions', render: r => <div style={{ display: 'flex', gap: 4 }}><Button size="sm" variant="ghost" onClick={() => setDetail(r)}>View</Button></div> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="My Orders" subtitle="GET /api/vendors/my/orders" />
      <Card>
        <div style={{ marginBottom: 14 }}><FilterTabs tabs={tabs} active={filter} onChange={setFilter} /></div>
        <Table columns={cols} data={filtered} />
      </Card>
      <Modal open={!!detail} onClose={() => setDetail(null)} title={`Order ${detail?.id}`}>
        {detail && <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            {[['Customer', detail.user], ['Phone', detail.phone], ['Items', detail.items], ['Total', `₹${detail.total}`], ['Payment', detail.payment], ['Delivery Boy', detail.deliveryBoy || 'Unassigned']].map(([k, v]) => (
              <div key={k} style={{ background: '#F8F9FD', borderRadius: 8, padding: '8px 10px' }}>
                <div style={{ fontSize: 10, color: '#9090A8', marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: '#4A4A68', marginBottom: 8 }}>Update Status</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Processing', 'Out for Delivery', 'Delivered', 'Cancelled'].map(s => <Button key={s} size="sm" variant={detail.status === s ? 'primary' : 'default'} onClick={() => updateStatus(detail.id, s)}>{s}</Button>)}
          </div>
        </>}
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR PRODUCTS ══════════════════════════════
export function VendorProducts() {
  const [products, setProducts] = useState(MOCK.products.filter(p => p.vendor === 'Fresh Greens'));
  const [showAdd, setShowAdd]   = useState(false);
  const [form, setForm]         = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const toggle = id => { setProducts(products.map(p => p.id === id ? { ...p, active: !p.active } : p)); toast('Product updated'); };

  const addProduct = () => {
    if (!form.nameEn || !form.price) { alert('Name and price required'); return; }
    setProducts([...products, { id: Date.now(), nameEn: form.nameEn, nameTe: form.nameTe || '', subCat: form.subCat || 'Vegetables', price: +form.price, mrp: +form.mrp || +form.price, emoji: form.emoji || '📦', stock: +form.stock || 0, tag: '', active: true, vendor: 'Fresh Greens', imageUrl: '' }]);
    toast('Product added — POST /api/vendors/my/products'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="My Products" subtitle={`${products.length} of 500 products (PRO plan)`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Product</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: 12 }}>
        {products.map(p => (
          <Card key={p.id} style={{ opacity: p.active ? 1 : 0.6 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
              <div onClick={() => toggle(p.id)} style={{ width: 36, height: 20, borderRadius: 10, cursor: 'pointer', position: 'relative', background: p.active ? '#1E9E4F' : '#D0D3E8', transition: 'background .2s' }}>
                <div style={{ position: 'absolute', top: 3, left: p.active ? 19 : 3, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
              </div>
            </div>
            <div style={{ fontSize: 34, textAlign: 'center', margin: '4px 0 8px' }}>{p.emoji}</div>
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 2 }}>{p.nameEn}</div>
            <div style={{ fontSize: 11, color: '#9090A8', marginBottom: 6 }}>{p.nameTe}</div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}><Badge color="blue">{p.subCat}</Badge><span style={{ fontSize: 11, color: '#9090A8' }}>Qty: {p.stock}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><span style={{ fontWeight: 500, fontSize: 15 }}>₹{p.price}</span><span style={{ fontSize: 11, color: '#9090A8', textDecoration: 'line-through', marginLeft: 5 }}>₹{p.mrp}</span></div>
              <Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /></Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => { setShowAdd(false); setForm({}); }} title="Add Product">
        <Alert type="info">POST /api/vendors/my/products</Alert>
        <FormRow><Input label="Name (EN) *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="Farm Fresh Spinach" /><Input label="Name (TE)" value={form.nameTe || ''} onChange={f('nameTe')} placeholder="తాజా పాలకూర" /></FormRow>
        <FormRow><Input label="Price *" type="number" value={form.price || ''} onChange={f('price')} /><Input label="MRP" type="number" value={form.mrp || ''} onChange={f('mrp')} /></FormRow>
        <FormRow><Select label="Sub-category" value={form.subCat || ''} onChange={f('subCat')}>{MOCK.subCategories.map(s => <option key={s.id} value={s.nameEn}>{s.nameEn}</option>)}</Select><Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🥦" /></FormRow>
        <Input label="Stock Qty" type="number" value={form.stock || ''} onChange={f('stock')} />
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addProduct}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR OFFERS ════════════════════════════════
export function VendorOffers() {
  const { toast, ToastContainer } = useToast();
  const [offers, setOffers] = useState(MOCK.offers);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({});
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const toggle = id => { setOffers(offers.map(o => o.id === id ? { ...o, active: !o.active } : o)); toast('Offer updated'); };
  const addOffer = () => {
    setOffers([...offers, { id: Date.now(), titleEn: form.titleEn || 'New Offer', titleTe: form.titleTe || '', type: form.type || 'PERCENT', value: +form.value || 0, minOrder: +form.minOrder || 0, maxDiscount: +form.maxDiscount || 0, validTill: form.validTill || '', emoji: '🎉', color: '#E8420A', active: true, usageCount: 0 }]);
    toast('Offer created — POST /api/offers'); setShowAdd(false); setForm({});
  };
  return (
    <div>
      <ToastContainer />
      <PageHeader title="My Offers" subtitle="PRO plan allows offer creation"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Create Offer</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 12 }}>
        {offers.map(o => (
          <Card key={o.id} style={{ opacity: o.active ? 1 : 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: o.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{o.emoji}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 500 }}>{o.titleEn}</div><span style={{ color: o.color, fontWeight: 500, fontSize: 14 }}>{o.type === 'PERCENT' ? `${o.value}% OFF` : `₹${o.value} OFF`}</span></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#9090A8', alignItems: 'center' }}>
              <span>Min ₹{o.minOrder} · {o.usageCount} used</span>
              <Toggle checked={o.active} onChange={() => toggle(o.id)} />
            </div>
          </Card>
        ))}
      </div>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create Offer">
        <FormRow><Input label="Title (EN) *" value={form.titleEn || ''} onChange={f('titleEn')} placeholder="Weekend Sale" /><Input label="Title (TE)" value={form.titleTe || ''} onChange={f('titleTe')} /></FormRow>
        <FormRow><Select label="Type" value={form.type || 'PERCENT'} onChange={f('type')}><option value="PERCENT">Percent</option><option value="FLAT">Flat</option></Select><Input label="Value" type="number" value={form.value || ''} onChange={f('value')} placeholder="20" /></FormRow>
        <FormRow><Input label="Min Order" type="number" value={form.minOrder || ''} onChange={f('minOrder')} /><Input label="Valid Till" value={form.validTill || ''} onChange={f('validTill')} placeholder="2025-06-30" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addOffer}>Create</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR DELIVERY BOYS ════════════════════════
export function VendorDeliveryBoys() {
  const [list, setList] = useState(MOCK.deliveryBoys.filter(d => d.status === 'ACTIVE'));
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({});
  const { toast, ToastContainer } = useToast();
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const add = () => {
    setList([...list, { id: Date.now(), name: form.name || '', phone: form.phone || '', vehicle: form.vehicle || 'Bike', vehicleNumber: form.vehicleNumber || '', status: 'PENDING', online: false, rating: 0, deliveries: 0, earnings: 0, payType: form.payType || 'PER_DELIVERY', rate: +form.rate || 30, aadhaar: '****0000' }]);
    toast('Delivery boy registered'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="My Delivery Boys" subtitle="Manage your own delivery team"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        {list.map(d => (
          <Card key={d.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#F8F9FD', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0 }}>
                <i className="ti ti-user" style={{ fontSize: 16 }} aria-hidden="true" />
                <span style={{ position: 'absolute', bottom: -1, right: -1, width: 11, height: 11, borderRadius: '50%', background: d.online ? '#1E9E4F' : '#D0D3E8', border: '2px solid #fff' }} />
              </div>
              <div><div style={{ fontWeight: 500, fontSize: 13 }}>{d.name}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{d.vehicle} · {d.vehicleNumber}</div></div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}><Badge color="gray">{d.payType} ₹{d.rate}</Badge><Badge color={d.online ? 'green' : 'gray'}>{d.online ? 'Online' : 'Offline'}</Badge></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {[['⭐ ' + d.rating, 'Rating'], [d.deliveries, 'Deliveries']].map(([v, l]) => (
                <div key={l} style={{ background: '#F8F9FD', borderRadius: 7, padding: '6px', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{v}</div><div style={{ fontSize: 10, color: '#9090A8' }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Delivery Boy">
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} /></FormRow>
        <FormRow><Select label="Vehicle" value={form.vehicle || 'Bike'} onChange={f('vehicle')}><option>Bike</option><option>Scooter</option><option>Cycle</option></Select><Input label="Vehicle No." value={form.vehicleNumber || ''} onChange={f('vehicleNumber')} /></FormRow>
        <FormRow><Select label="Pay Type" value={form.payType || 'PER_DELIVERY'} onChange={f('payType')}><option>PER_DELIVERY</option><option>DAILY</option><option>WEEKLY</option></Select><Input label="Rate (₹)" type="number" value={form.rate || ''} onChange={f('rate')} /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={add}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR TEAM ══════════════════════════════════
export function VendorTeam() {
  const [members, setMembers] = useState([
    { id: 1, name: 'Anita Reddy', phone: '9876543210', role: 'Owner', active: true },
    { id: 2, name: 'Kiran Kumar', phone: '9765432100', role: 'Manager', active: true },
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({});
  const { toast, ToastContainer } = useToast();
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const cols = [
    { header: 'Name', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFF0EB', color: '#C2340A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500 }}>{r.name[0]}</div><span style={{ fontWeight: 500 }}>{r.name}</span></div> },
    { header: 'Phone', key: 'phone' },
    { header: 'Role', render: r => <Badge color={r.role === 'Owner' ? 'orange' : 'gray'}>{r.role}</Badge> },
    { header: 'Status', render: r => <Badge color={r.active ? 'green' : 'red'}>{r.active ? 'Active' : 'Inactive'}</Badge> },
    { header: 'Actions', render: r => <Button size="sm" variant="danger" onClick={() => { setMembers(members.filter(m => m.id !== r.id)); toast('Member removed — DELETE /api/vendors/my/users/' + r.id); }}>Remove</Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Team Members" subtitle="POST /api/vendors/my/users — map users to your vendor account"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Member</Button>} />
      <Alert type="info">Team members can log in to this vendor portal and manage orders, products, and bookings based on their role.</Alert>
      <Card><Table columns={cols} data={members} /></Card>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Team Member">
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} /></FormRow>
        <Select label="Role" value={form.role || 'Manager'} onChange={f('role')}><option>Manager</option><option>Operator</option><option>Delivery Supervisor</option></Select>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={() => { setMembers([...members, { id: Date.now(), name: form.name || '', phone: form.phone || '', role: form.role || 'Manager', active: true }]); toast('Member added'); setShowAdd(false); setForm({}); }}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR PAYOUTS ═══════════════════════════════
export function VendorPayouts() {
  const { toast, ToastContainer } = useToast();
  const transactions = [
    { id: 'TXN001', type: 'Sale', orders: 42, gross: 12840, commission: 1284, net: 11556, date: 'May 8, 2025', status: 'Paid' },
    { id: 'TXN002', type: 'Sale', orders: 38, gross: 11200, commission: 1120, net: 10080, date: 'May 1, 2025', status: 'Paid' },
    { id: 'TXN003', type: 'Pending', orders: 19, gross: 5820, commission: 582, net: 5238, date: 'May 10, 2025', status: 'Pending' },
  ];
  const cols = [
    { header: 'Txn ID', render: r => <span style={{ fontFamily: 'monospace', fontWeight: 500 }}>{r.id}</span> },
    { header: 'Orders', render: r => <span style={{ fontWeight: 500 }}>{r.orders}</span> },
    { header: 'Gross', render: r => <span>₹{r.gross.toLocaleString()}</span> },
    { header: 'Commission (10%)', render: r => <span style={{ color: '#EF4444' }}>-₹{r.commission.toLocaleString()}</span> },
    { header: 'Net Payout', render: r => <span style={{ fontWeight: 500, color: '#1E9E4F' }}>₹{r.net.toLocaleString()}</span> },
    { header: 'Date', key: 'date', style: { fontSize: 11, color: '#9090A8' } },
    { header: 'Status', render: r => <Badge color={r.status === 'Paid' ? 'green' : 'amber'}>{r.status}</Badge> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Payouts" subtitle="GET /api/vendors/{id}/payouts" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        <StatCard label="This Month Earnings" value="₹21,594" sub="After 10% commission" subColor="#1E9E4F" />
        <StatCard label="Pending Payout" value="₹5,238" sub="Will be processed on May 15" subColor="#F59E0B" />
        <StatCard label="Total Earned" value="₹1,24,800" sub="All time since Jan 2025" />
      </div>
      <Card>
        <CardHeader title="Payout history" />
        <Table columns={cols} data={transactions} />
      </Card>
    </div>
  );
}

// ═══════════════ VENDOR SUBSCRIPTION ═════════════════════════
export function VendorSubscription() {
  const { toast, ToastContainer } = useToast();
  return (
    <div>
      <ToastContainer />
      <PageHeader title="Subscription" subtitle="POST /api/vendor-plans/subscribe" />
      <Alert type="info">Your current plan: <strong>PRO — ₹1,499/month</strong>. Your renewal date is June 1, 2025.</Alert>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12 }}>
        {MOCK.plans.map(p => {
          const active = p.name === 'Pro';
          const feats = [`${p.commission}% commission`, `${p.maxProducts === 99999 ? 'Unlimited' : p.maxProducts} products`, `${p.maxDeliveryBoys} delivery boys`, p.canCreateOffers ? 'Create offers' : 'No offers', p.hasAnalytics ? 'Analytics' : 'Basic stats'];
          return (
            <Card key={p.id} style={{ border: active ? `2px solid ${p.color}` : '0.5px solid #E5E7F0' }}>
              {active && <div style={{ background: '#FFF0EB', color: '#C2340A', fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 8, marginBottom: 10, display: 'inline-block' }}>Current Plan</div>}
              <div style={{ fontSize: 24, marginBottom: 6 }}>{p.emoji}</div>
              <div style={{ fontSize: 16, fontWeight: 500, color: p.color }}>{p.name}</div>
              <div style={{ fontSize: 22, fontWeight: 500, margin: '8px 0' }}>{p.price === 0 ? 'Free' : `₹${p.price.toLocaleString()}`}{p.price > 0 && <span style={{ fontSize: 12, fontWeight: 400, color: '#9090A8' }}>/mo</span>}</div>
              <div style={{ borderTop: '0.5px solid #F0F1F8', paddingTop: 10, marginBottom: 12 }}>
                {feats.map(feat => <div key={feat} style={{ fontSize: 12, color: '#4A4A68', padding: '4px 0', display: 'flex', alignItems: 'center', gap: 6 }}><i className="ti ti-check" style={{ color: p.color, fontSize: 12 }} aria-hidden="true" />{feat}</div>)}
              </div>
              <Button variant={active ? 'default' : 'primary'} size="sm" style={{ width: '100%' }} onClick={() => { if (!active) toast(`Subscribed to ${p.name} — POST /api/vendor-plans/subscribe`); }}>
                {active ? 'Current plan' : 'Switch to ' + p.name}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════ VENDOR PROFILE ═══════════════════════════════
export function VendorProfile() {
  const [profile, setProfile] = useState(myVendor);
  const { toast, ToastContainer } = useToast();

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Business Profile" subtitle="PUT /api/vendors/{id}" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Card>
          <CardHeader title="Business info" />
          <Input label="Business Name" defaultValue={profile.businessName} onChange={e => setProfile({ ...profile, businessName: e.target.value })} />
          <Select label="Business Type" defaultValue={profile.businessType}><option>Grocery</option><option>Food</option><option>Pharmacy</option><option>Services</option></Select>
          <FormRow><Input label="GST Number" defaultValue={profile.gstNumber} /><Input label="FSSAI Number" defaultValue={profile.fssaiNumber || ''} /></FormRow>
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('Profile saved — PUT /api/vendors/' + profile.id)}>Save Profile</Button>
        </Card>
        <Card>
          <CardHeader title="Operating hours" />
          <Alert type="info">These times control when customers can place orders from your store.</Alert>
          <FormRow><Input label="Opening Time" type="time" defaultValue={profile.operatingFrom || '08:00'} /><Input label="Closing Time" type="time" defaultValue={profile.operatingTo || '22:00'} /></FormRow>
          <FormRow><Input label="City" defaultValue={profile.city} /><Input label="Pincode" defaultValue={profile.pincode} /></FormRow>
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('Hours updated')}>Update Hours</Button>
        </Card>
        <Card>
          <CardHeader title="Contact details" />
          <Input label="Owner Name" defaultValue={profile.ownerName} />
          <Input label="Phone" defaultValue={profile.phone} />
          <Input label="Email" type="email" placeholder="vendor@babai.com" />
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('Contact updated')}>Save Contact</Button>
        </Card>
        <Card>
          <CardHeader title="Account overview" />
          {[['Plan', profile.plan], ['Status', profile.status], ['Total Orders', profile.totalOrders], ['Rating', profile.rating > 0 ? '⭐ ' + profile.rating : 'No ratings'], ['Revenue', profile.revenue], ['City', profile.city]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '0.5px solid #F0F1F8', fontSize: 13 }}>
              <span style={{ color: '#9090A8' }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ═══════════════ VENDOR BANK ══════════════════════════════════
export function VendorBank() {
  const { toast, ToastContainer } = useToast();
  return (
    <div>
      <ToastContainer />
      <PageHeader title="Bank Details" subtitle="PUT /api/vendors/my/bank — used for weekly payouts" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Card>
          <CardHeader title="Bank account" />
          <Alert type="warning">Bank details are encrypted and used only for payout processing.</Alert>
          <Input label="Account Holder Name" placeholder="Anita Reddy" />
          <Input label="Account Number" type="password" placeholder="●●●●●●●●1234" />
          <Input label="IFSC Code" placeholder="SBIN0001234" />
          <Input label="Bank Name" placeholder="State Bank of India" />
          <Input label="Branch" placeholder="Banjara Hills, Hyderabad" />
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('Bank details saved — PUT /api/vendors/my/bank')}>Save Bank Details</Button>
        </Card>
        <Card>
          <CardHeader title="UPI (alternate)" />
          <Input label="UPI ID" placeholder="vendor@upi" />
          <Input label="UPI Name" placeholder="Anita Reddy" />
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('UPI saved')}>Save UPI</Button>
          <div style={{ marginTop: 16 }}>
            <CardHeader title="Payout schedule" />
            <div style={{ fontSize: 13, color: '#4A4A68', lineHeight: 1.8 }}>
              <div><strong>Weekly payouts</strong> every Monday</div>
              <div>Commission deducted: <strong>10%</strong> (PRO plan)</div>
              <div>Minimum payout: <strong>₹500</strong></div>
              <div>Processing time: <strong>1-2 business days</strong></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
