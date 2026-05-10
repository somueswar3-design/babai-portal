import React, { useState } from 'react';
import { MOCK } from '../../api/mockData';
import { Card, CardHeader, Table, StatusBadge, Badge, Button, FilterTabs, SearchBox, Modal, Input, Select, FormRow, Toggle, useToast, Alert, ConfirmDialog } from '../../components/ui';
import { PageHeader } from '../../components/layout';

// ═══════════════ SERVICES ═════════════════════════════════════
export function ServicesPage() {
  const [services, setServices] = useState(MOCK.services);
  const [packs, setPacks]       = useState(MOCK.servicePacks);
  const [showSvc, setShowSvc]   = useState(false);
  const [showPack, setShowPack] = useState(false);
  const [form, setForm]         = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const toggleSvc = id => {
    setServices(services.map(s => s.id === id ? { ...s, active: !s.active } : s));
    toast('Service status updated');
  };

  const addService = () => {
    if (!form.nameEn || !form.price) { alert('Name & price required'); return; }
    setServices([...services, { id: Date.now(), nameEn: form.nameEn, nameTe: form.nameTe || '', cat: form.cat || 'Cleaning', price: +form.price, mrp: +form.mrp || +form.price, emoji: form.emoji || '🔧', duration: form.duration || '1 hr', bookings: 0, rating: 0, active: true }]);
    toast('Service added'); setShowSvc(false); setForm({});
  };

  const addPack = () => {
    if (!form.nameEn || !form.price) { alert('Name & price required'); return; }
    setPacks([...packs, { id: Date.now(), serviceId: +form.serviceId || 1, nameEn: form.nameEn, sessions: +form.sessions || 3, price: +form.price, mrp: +form.mrp || +form.price, validityDays: +form.validity || 30, isPopular: false, active: true }]);
    toast('Service pack added'); setShowPack(false); setForm({});
  };

  const cols = [
    { header: 'Service', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 20 }}>{r.emoji}</span><span style={{ fontWeight: 500 }}>{r.nameEn}</span></div> },
    { header: 'Telugu', key: 'nameTe', style: { color: '#4A4A68', fontSize: 12 } },
    { header: 'Category', render: r => <Badge color="blue">{r.cat}</Badge> },
    { header: 'Price', render: r => <span style={{ fontWeight: 500 }}>₹{r.price}</span> },
    { header: 'MRP', render: r => <span style={{ color: '#9090A8', textDecoration: 'line-through' }}>₹{r.mrp}</span> },
    { header: 'Duration', key: 'duration', style: { color: '#4A4A68', fontSize: 12 } },
    { header: 'Bookings', render: r => <span style={{ fontWeight: 500 }}>{r.bookings}</span> },
    { header: 'Rating', render: r => r.rating > 0 ? <span><i className="ti ti-star" style={{ color: '#F59E0B', fontSize: 12 }} aria-hidden="true" /> {r.rating}</span> : '—' },
    { header: 'Active', render: r => <Toggle checked={r.active} onChange={() => toggleSvc(r.id)} /> },
    { header: 'Actions', render: r => <Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /></Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Services" subtitle={`${services.length} services`}
        action={<div style={{ display: 'flex', gap: 8 }}><Button size="sm" onClick={() => setShowPack(true)}><i className="ti ti-packages" aria-hidden="true" /> Add Pack</Button><Button variant="primary" size="sm" onClick={() => setShowSvc(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Service</Button></div>} />
      <Card style={{ marginBottom: 14 }}>
        <CardHeader title="Services catalogue" subtitle="All bookable services" />
        <Table columns={cols} data={services} />
      </Card>
      <Card>
        <CardHeader title="Service packs" subtitle="Multi-session subscription packs"
          action={<Button size="sm" variant="primary" onClick={() => setShowPack(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Pack</Button>} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
          {packs.map(pk => (
            <div key={pk.id} style={{ border: `2px solid ${pk.isPopular ? '#E8420A' : '#E5E7F0'}`, borderRadius: 10, padding: 14, background: '#fff' }}>
              {pk.isPopular && <Badge color="orange" style={{ marginBottom: 8, display: 'block' }}>Most Popular</Badge>}
              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>{pk.nameEn}</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: '#E8420A', marginBottom: 6 }}>₹{pk.price}<span style={{ fontSize: 12, color: '#9090A8', fontWeight: 400, textDecoration: 'line-through', marginLeft: 6 }}>₹{pk.mrp}</span></div>
              <div style={{ fontSize: 12, color: '#4A4A68', marginBottom: 4 }}>{pk.sessions} sessions</div>
              <div style={{ fontSize: 11, color: '#9090A8' }}>Valid for {pk.validityDays} days</div>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={showSvc} onClose={() => setShowSvc(false)} title="Add Service">
        <FormRow><Input label="Name (English) *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="Full Home Deep Clean" /><Input label="Name (Telugu)" value={form.nameTe || ''} onChange={f('nameTe')} placeholder="పూర్తి ఇల్లు శుభ్రపరచడం" /></FormRow>
        <FormRow><Input label="Price (₹) *" type="number" value={form.price || ''} onChange={f('price')} placeholder="999" /><Input label="MRP (₹)" type="number" value={form.mrp || ''} onChange={f('mrp')} placeholder="1399" /></FormRow>
        <FormRow><Select label="Category" value={form.cat || ''} onChange={f('cat')}><option>Cleaning</option><option>Plumbing</option><option>Electrician</option><option>Painting</option><option>Salon</option></Select><Input label="Duration" value={form.duration || ''} onChange={f('duration')} placeholder="4-5 hrs" /></FormRow>
        <FormRow><Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🏠" style={{ width: 80 }} /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addService}>Add Service</Button><Button style={{ flex: 1 }} onClick={() => setShowSvc(false)}>Cancel</Button></div>
      </Modal>

      <Modal open={showPack} onClose={() => setShowPack(false)} title="Add Service Pack">
        <Select label="Service" value={form.serviceId || ''} onChange={f('serviceId')}>{services.map(s => <option key={s.id} value={s.id}>{s.nameEn}</option>)}</Select>
        <Input label="Pack Name *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="3-Session Home Clean" />
        <FormRow><Input label="Sessions" type="number" value={form.sessions || ''} onChange={f('sessions')} placeholder="3" /><Input label="Validity (days)" type="number" value={form.validity || ''} onChange={f('validity')} placeholder="30" /></FormRow>
        <FormRow><Input label="Price (₹) *" type="number" value={form.price || ''} onChange={f('price')} placeholder="799" /><Input label="MRP (₹)" type="number" value={form.mrp || ''} onChange={f('mrp')} placeholder="999" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addPack}>Add Pack</Button><Button style={{ flex: 1 }} onClick={() => setShowPack(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDORS ══════════════════════════════════════
export function VendorsPage() {
  const [vendors, setVendors]   = useState(MOCK.vendors);
  const [filter, setFilter]     = useState('All');
  const [showAdd, setShowAdd]   = useState(false);
  const [detail, setDetail]     = useState(null);
  const [form, setForm]         = useState({});
  const [confirm, setConfirm]   = useState(null);
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const tabs = ['All', 'PENDING', 'APPROVED', 'SUSPENDED'];
  const filtered = filter === 'All' ? vendors : vendors.filter(v => v.status === filter);

  const approve = id => { setVendors(vendors.map(v => v.id === id ? { ...v, status: 'APPROVED' } : v)); toast('Vendor approved — PUT /api/vendors/' + id + '/approve'); setDetail(null); };
  const reject  = id => { setVendors(vendors.map(v => v.id === id ? { ...v, status: 'SUSPENDED' } : v)); toast('Vendor rejected'); setDetail(null); setConfirm(null); };
  const suspend = id => { setVendors(vendors.map(v => v.id === id ? { ...v, status: 'SUSPENDED' } : v)); toast('Vendor suspended'); setDetail(null); };

  const addVendor = () => {
    if (!form.businessName || !form.phone) { alert('Name and phone required'); return; }
    setVendors([...vendors, { id: Date.now(), businessName: form.businessName, businessType: form.businessType || 'Grocery', ownerName: form.ownerName || '', phone: form.phone, city: form.city || '', pincode: form.pincode || '', status: 'PENDING', plan: 'FREE', rating: 0, totalOrders: 0, revenue: '₹0', gstNumber: form.gstNumber || '', fssaiNumber: '', isOpen: false }]);
    toast('Vendor registered — POST /api/vendors/register'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <ConfirmDialog open={!!confirm} title="Reject Vendor" message={`Are you sure you want to reject ${confirm?.businessName}?`} danger onConfirm={() => reject(confirm?.id)} onCancel={() => setConfirm(null)} />
      <PageHeader title="Vendors" subtitle={`${vendors.filter(v => v.status === 'PENDING').length} pending approval`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Register Vendor</Button>} />

      <div style={{ marginBottom: 14 }}>
        <FilterTabs tabs={tabs} active={filter} onChange={setFilter} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
        {filtered.map(v => (
          <Card key={v.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{v.businessName}</div>
                <div style={{ fontSize: 12, color: '#9090A8' }}>{v.phone}</div>
              </div>
              <StatusBadge status={v.status} />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge color="blue">{v.businessType}</Badge>
              <Badge color="gray">{v.city} — {v.pincode}</Badge>
              <Badge color="purple">{v.plan}</Badge>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 10 }}>
              {[['Orders', v.totalOrders], ['Rating', v.rating || '—'], ['Revenue', v.revenue]].map(([l, val]) => (
                <div key={l} style={{ background: '#F8F9FD', borderRadius: 8, padding: '6px 8px', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{val}</div>
                  <div style={{ fontSize: 10, color: '#9090A8' }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {v.status === 'PENDING' ? (
                <>
                  <Button variant="success" size="sm" style={{ flex: 1 }} onClick={() => approve(v.id)}><i className="ti ti-check" aria-hidden="true" /> Approve</Button>
                  <Button variant="danger" size="sm" style={{ flex: 1 }} onClick={() => setConfirm(v)}>Reject</Button>
                </>
              ) : (
                <>
                  <Button size="sm" style={{ flex: 1 }} onClick={() => setDetail(v)}>View</Button>
                  <Button size="sm" style={{ flex: 1 }}>Payout</Button>
                  {v.status === 'APPROVED' && <Button size="sm" variant="danger" style={{ flex: 1 }} onClick={() => suspend(v.id)}>Suspend</Button>}
                </>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Detail Modal */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.businessName} width={520}>
        {detail && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              {[['Owner', detail.ownerName || '—'], ['Phone', detail.phone], ['Type', detail.businessType], ['City', detail.city], ['Pincode', detail.pincode], ['Plan', detail.plan], ['GST', detail.gstNumber || '—'], ['FSSAI', detail.fssaiNumber || '—']].map(([k, v]) => (
                <div key={k} style={{ background: '#F8F9FD', borderRadius: 8, padding: '8px 10px' }}>
                  <div style={{ fontSize: 10, color: '#9090A8', marginBottom: 2 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {detail.status === 'APPROVED' && <Button variant="danger" size="sm" onClick={() => suspend(detail.id)}>Suspend</Button>}
              <Button size="sm">View Orders</Button>
              <Button size="sm">Create Payout</Button>
              <Button size="sm">Map User</Button>
            </div>
          </>
        )}
      </Modal>

      {/* Add Vendor Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Register Vendor">
        <Alert type="info">POST /api/vendors/register</Alert>
        <FormRow><Input label="Business Name *" value={form.businessName || ''} onChange={f('businessName')} placeholder="Fresh Greens Store" /><Select label="Business Type" value={form.businessType || ''} onChange={f('businessType')}><option>Grocery</option><option>Food</option><option>Pharmacy</option><option>Services</option><option>Beauty</option></Select></FormRow>
        <FormRow><Input label="Owner Phone *" value={form.phone || ''} onChange={f('phone')} placeholder="9876543210" /><Input label="City" value={form.city || ''} onChange={f('city')} placeholder="Hyderabad" /></FormRow>
        <FormRow><Input label="Pincode" value={form.pincode || ''} onChange={f('pincode')} placeholder="500081" /><Input label="GST Number" value={form.gstNumber || ''} onChange={f('gstNumber')} placeholder="36XXXXX" /></FormRow>
        <Select label="Initial Plan" value={form.plan || 'FREE'} onChange={f('plan')}><option value="FREE">FREE</option><option value="BASIC">BASIC — ₹499/mo</option><option value="PRO">PRO — ₹1499/mo</option><option value="ENTERPRISE">ENTERPRISE — ₹4999/mo</option></Select>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addVendor}>Register</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ USERS ════════════════════════════════════════
export function UsersPage() {
  const [users, setUsers]     = useState(MOCK.users);
  const [search, setSearch]   = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.phone.includes(search));

  const toggle = id => { setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u)); toast('User status updated'); };
  const addUser = () => {
    if (!form.name || !form.phone) { alert('Name & phone required'); return; }
    setUsers([...users, { id: Date.now(), name: form.name, phone: form.phone, email: form.email || '', city: form.city || '', orders: 0, spent: 0, lang: form.lang || 'en', role: form.role || 'Customer', joined: 'May 2025', active: true }]);
    toast('User created — POST /api/users'); setShowAdd(false); setForm({});
  };

  const cols = [
    { header: 'User', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F8F9FD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, color: '#4A4A68', flexShrink: 0 }}>
          {r.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
        </div>
        <div><div style={{ fontWeight: 500 }}>{r.name}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{r.email}</div></div>
      </div>
    )},
    { header: 'Phone', key: 'phone', style: { fontSize: 12 } },
    { header: 'City', key: 'city' },
    { header: 'Orders', render: r => <span style={{ fontWeight: 500, textAlign: 'center', display: 'block' }}>{r.orders}</span> },
    { header: 'Total Spent', render: r => <span style={{ fontWeight: 500, color: '#1E9E4F' }}>₹{r.spent.toLocaleString()}</span> },
    { header: 'Lang', render: r => <Badge color={r.lang === 'te' ? 'purple' : 'blue'}>{r.lang.toUpperCase()}</Badge> },
    { header: 'Role', render: r => <Badge color="gray">{r.role}</Badge> },
    { header: 'Joined', key: 'joined', style: { fontSize: 11, color: '#9090A8' } },
    { header: 'Status', render: r => <StatusBadge status={r.active ? 'ACTIVE' : 'Blocked'} /> },
    { header: 'Actions', render: r => <Button size="sm" variant={r.active ? 'danger' : 'success'} onClick={() => toggle(r.id)}>{r.active ? 'Block' : 'Unblock'}</Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Users" subtitle={`${users.length} registered users`}
        action={<div style={{ display: 'flex', gap: 8 }}><SearchBox value={search} onChange={setSearch} placeholder="Search users…" /><Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add User</Button></div>} />
      <Card><Table columns={cols} data={filtered} /></Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add User">
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} placeholder="Priya Sharma" /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} placeholder="+91 98765 43210" /></FormRow>
        <FormRow><Input label="Email" value={form.email || ''} onChange={f('email')} placeholder="priya@email.com" /><Input label="City" value={form.city || ''} onChange={f('city')} placeholder="Hyderabad" /></FormRow>
        <FormRow><Select label="Role" value={form.role || 'Customer'} onChange={f('role')}><option>Customer</option><option>Vendor</option><option>DeliveryBoy</option><option>ServicePerson</option><option>Admin</option></Select><Select label="Language" value={form.lang || 'en'} onChange={f('lang')}><option value="en">English</option><option value="te">Telugu</option></Select></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addUser}>Add User</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ DELIVERY BOYS ════════════════════════════════
export function DeliveryBoysPage() {
  const [list, setList]       = useState(MOCK.deliveryBoys);
  const [filter, setFilter]   = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const tabs = ['All', 'PENDING', 'ACTIVE', 'INACTIVE'];
  const filtered = filter === 'All' ? list : list.filter(d => d.status === filter);

  const approve = id => { setList(list.map(d => d.id === id ? { ...d, status: 'ACTIVE' } : d)); toast('Delivery boy approved — PUT /api/delivery-boys/' + id + '/approve'); };
  const addDB = () => {
    if (!form.name || !form.phone) { alert('Name & phone required'); return; }
    setList([...list, { id: Date.now(), name: form.name, phone: form.phone, vehicle: form.vehicle || 'Bike', vehicleNumber: form.vehicleNumber || 'N/A', status: 'PENDING', online: false, rating: 0, deliveries: 0, earnings: 0, payType: form.payType || 'PER_DELIVERY', rate: +form.rate || 30, aadhaar: '****0000' }]);
    toast('Delivery boy registered'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Delivery Boys" subtitle={`${list.filter(d => d.status === 'PENDING').length} pending approval`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Delivery Boy</Button>} />
      <div style={{ marginBottom: 14 }}><FilterTabs tabs={tabs} active={filter} onChange={setFilter} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
        {filtered.map(d => (
          <Card key={d.id}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F8F9FD', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0 }}>
                <i className="ti ti-user" style={{ fontSize: 18, color: '#4A4A68' }} aria-hidden="true" />
                <span style={{ position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderRadius: '50%', background: d.online ? '#1E9E4F' : '#D0D3E8', border: '2px solid #fff' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{d.name}</div>
                <div style={{ fontSize: 11, color: '#9090A8' }}>{d.phone}</div>
              </div>
              <StatusBadge status={d.status} />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge color="blue"><i className="ti ti-bike" aria-hidden="true" /> {d.vehicle}</Badge>
              <Badge color="gray">{d.payType} — ₹{d.rate}</Badge>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 10 }}>
              {[['⭐ '+d.rating, 'Rating'], [d.deliveries, 'Deliveries'], ['₹'+d.earnings.toLocaleString(), 'Earned']].map(([v, l]) => (
                <div key={l} style={{ background: '#F8F9FD', borderRadius: 8, padding: '6px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, fontWeight: 500 }}>{v}</div>
                  <div style={{ fontSize: 9, color: '#9090A8' }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {d.status === 'PENDING' ? <Button variant="success" size="sm" style={{ flex: 1 }} onClick={() => approve(d.id)}><i className="ti ti-check" aria-hidden="true" /> Approve</Button> : <Button size="sm" style={{ flex: 1 }}>View</Button>}
              <Button size="sm" style={{ flex: 1 }}>Payout</Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Delivery Boy">
        <Alert type="info">POST /api/delivery-boys/register</Alert>
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} placeholder="Suresh Kumar" /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} placeholder="9876543210" /></FormRow>
        <FormRow><Select label="Vehicle" value={form.vehicle || 'Bike'} onChange={f('vehicle')}><option>Bike</option><option>Scooter</option><option>Cycle</option><option>Van</option></Select><Input label="Vehicle Number" value={form.vehicleNumber || ''} onChange={f('vehicleNumber')} placeholder="TS09AB1234" /></FormRow>
        <FormRow><Select label="Payment Type" value={form.payType || 'PER_DELIVERY'} onChange={f('payType')}><option>PER_DELIVERY</option><option>DAILY</option><option>WEEKLY</option><option>MONTHLY</option></Select><Input label="Rate (₹)" type="number" value={form.rate || ''} onChange={f('rate')} placeholder="30" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addDB}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ SERVICE PERSONS ══════════════════════════════
export function ServicePersonsPage() {
  const [list, setList]       = useState(MOCK.servicePersons);
  const [filter, setFilter]   = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [showPay, setShowPay] = useState(false);
  const [selectedSP, setSelectedSP] = useState(null);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const tabs = ['All', 'PENDING', 'ACTIVE', 'INACTIVE'];
  const filtered = filter === 'All' ? list : list.filter(s => s.status === filter);

  const approve = id => { setList(list.map(s => s.id === id ? { ...s, status: 'ACTIVE', verified: true } : s)); toast('Service person approved & verified'); };
  const setPay  = () => {
    setList(list.map(s => s.id === selectedSP?.id ? { ...s, payType: form.payType || s.payType, rate: +form.rate || s.rate } : s));
    toast(`PUT /api/service-persons/${selectedSP?.id}/payment-config`);
    setShowPay(false); setForm({});
  };
  const addSP = () => {
    if (!form.name || !form.phone) { alert('Name & phone required'); return; }
    setList([...list, { id: Date.now(), name: form.name, phone: form.phone, bio: '', skills: (form.skills || '').split(',').map(s => s.trim()), status: 'PENDING', verified: false, rating: 0, jobs: 0, wallet: 0, payType: form.payType || 'PER_JOB', rate: +form.rate || 0, available: false, experience: form.experience || '' }]);
    toast('Service person registered'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Service Persons" subtitle={`${list.filter(s => s.status === 'PENDING').length} pending approval`}
        action={<div style={{ display: 'flex', gap: 8 }}><Button size="sm" onClick={() => setShowPay(true)}><i className="ti ti-cash" aria-hidden="true" /> Set Payment</Button><Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add</Button></div>} />
      <div style={{ marginBottom: 14 }}><FilterTabs tabs={tabs} active={filter} onChange={setFilter} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
        {filtered.map(s => (
          <Card key={s.id}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, borderRadius: '50%', background: s.status === 'ACTIVE' ? '#E8F8EF' : '#F8F9FD', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0 }}>
                <i className="ti ti-user" style={{ fontSize: 20, color: s.status === 'ACTIVE' ? '#1E9E4F' : '#4A4A68' }} aria-hidden="true" />
                {s.verified && <span style={{ position: 'absolute', bottom: -2, right: -2, width: 16, height: 16, borderRadius: '50%', background: '#1E9E4F', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="ti ti-check" style={{ fontSize: 9, color: '#fff' }} aria-hidden="true" /></span>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: '#9090A8' }}>{s.phone}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 4, flexWrap: 'wrap' }}>
                  {s.skills.map(sk => <Badge key={sk} color="blue">{sk}</Badge>)}
                </div>
              </div>
              <StatusBadge status={s.status} />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge color="gray">{s.payType}{s.rate > 0 ? ` — ₹${s.rate}` : ''}</Badge>
              <Badge color="green">Wallet: ₹{s.wallet.toLocaleString()}</Badge>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
              {[['⭐ '+s.rating, 'Rating'], [s.jobs, 'Jobs']].map(([v, l]) => (
                <div key={l} style={{ background: '#F8F9FD', borderRadius: 8, padding: '6px', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{v}</div>
                  <div style={{ fontSize: 10, color: '#9090A8' }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {s.status === 'PENDING'
                ? <Button variant="success" size="sm" style={{ flex: 1 }} onClick={() => approve(s.id)}><i className="ti ti-check" aria-hidden="true" /> Approve & Verify</Button>
                : <>
                  <Button size="sm" style={{ flex: 1 }} onClick={() => { setSelectedSP(s); setForm({ payType: s.payType, rate: s.rate }); setShowPay(true); }}>Set Pay</Button>
                  <Button size="sm" style={{ flex: 1 }}>Payout</Button>
                </>
              }
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Service Person">
        <Alert type="info">POST /api/service-persons/register</Alert>
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} placeholder="Ravi Kumar" /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} placeholder="9876543210" /></FormRow>
        <FormRow><Input label="Skills (comma separated)" value={form.skills || ''} onChange={f('skills')} placeholder="Cleaning, Plumbing" /><Input label="Experience" value={form.experience || ''} onChange={f('experience')} placeholder="3 years" /></FormRow>
        <FormRow><Select label="Payment Type" value={form.payType || 'PER_JOB'} onChange={f('payType')}><option>PER_JOB</option><option>HOURLY</option><option>WEEKLY</option><option>MONTHLY</option></Select><Input label="Rate (₹)" type="number" value={form.rate || ''} onChange={f('rate')} placeholder="0 for PER_JOB" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addSP}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>

      <Modal open={showPay} onClose={() => { setShowPay(false); setSelectedSP(null); }} title="Set Payment Config">
        <Alert type="info">PUT /api/service-persons/{'{id}'}/payment-config</Alert>
        {selectedSP && <div style={{ marginBottom: 12, padding: '8px 12px', background: '#F8F9FD', borderRadius: 8 }}><strong>{selectedSP.name}</strong> — current: {selectedSP.payType} {selectedSP.rate > 0 ? '₹' + selectedSP.rate : ''}</div>}
        {!selectedSP && <Select label="Service Person">{list.filter(s => s.status === 'ACTIVE').map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</Select>}
        <FormRow><Select label="Payment Type" value={form.payType || 'PER_JOB'} onChange={f('payType')}><option value="PER_JOB">PER_JOB (80% of booking)</option><option value="HOURLY">HOURLY</option><option value="WEEKLY">WEEKLY</option><option value="MONTHLY">MONTHLY</option></Select><Input label="Rate Amount (₹)" type="number" value={form.rate || ''} onChange={f('rate')} placeholder="0 for PER_JOB" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={setPay}>Save Config</Button><Button style={{ flex: 1 }} onClick={() => setShowPay(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}
