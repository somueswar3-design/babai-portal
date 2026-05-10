import React, { useState } from 'react';
import { MOCK } from '../../api/mockData';
import { Card, CardHeader, Table, StatusBadge, Badge, Button, FilterTabs, SearchBox, Modal, Input, Select, FormRow, useToast, Alert } from '../../components/ui';
import { PageHeader } from '../../components/layout';

// ═══════════════ ORDERS ═══════════════════════════════════════
export function OrdersPage() {
  const [filter, setFilter]   = useState('All');
  const [search, setSearch]   = useState('');
  const [orders, setOrders]   = useState(MOCK.orders);
  const [showAdd, setShowAdd] = useState(false);
  const [detail, setDetail]   = useState(null);
  const { toast, ToastContainer } = useToast();

  const tabs = ['All', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const filtered = orders.filter(o => {
    const matchF = filter === 'All' || o.status === filter;
    const matchS = !search || o.user.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    return matchF && matchS;
  });

  const updateStatus = (id, status) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    setDetail(null);
    toast(`Order ${id} updated to ${status}`);
  };

  const cols = [
    { header: 'Order ID', render: r => <span style={{ color: '#1A56DB', fontWeight: 500, cursor: 'pointer' }} onClick={() => setDetail(r)}>{r.id}</span> },
    { header: 'Customer', render: r => <div><div style={{ fontWeight: 500 }}>{r.user}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{r.phone}</div></div> },
    { header: 'Address', key: 'address', style: { color: '#4A4A68', fontSize: 11 } },
    { header: 'Items', key: 'items', style: { color: '#4A4A68' } },
    { header: 'Total', render: r => <span style={{ fontWeight: 500 }}>₹{r.total}</span> },
    { header: 'Payment', render: r => <Badge color="blue">{r.payment}</Badge> },
    { header: 'Vendor', key: 'vendor', style: { color: '#4A4A68', fontSize: 12 } },
    { header: 'Status', render: r => <StatusBadge status={r.status} /> },
    { header: 'Time', key: 'time', style: { color: '#9090A8', fontSize: 11 } },
    {
      header: 'Actions', render: r => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button size="sm" variant="ghost" onClick={() => setDetail(r)}>View</Button>
          {r.status === 'Processing' && <Button size="sm" variant="ghost" onClick={() => updateStatus(r.id, 'Out for Delivery')}>Dispatch</Button>}
        </div>
      )
    },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Orders" subtitle={`${orders.length} total orders`} action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Manual Order</Button>} />

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 10, flexWrap: 'wrap' }}>
          <FilterTabs tabs={tabs} active={filter} onChange={setFilter} />
          <SearchBox value={search} onChange={setSearch} placeholder="Search orders…" />
        </div>
        <Table columns={cols} data={filtered} emptyText="No orders match the filter" />
      </Card>

      {/* Order Detail Modal */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={`Order ${detail?.id}`} width={520}>
        {detail && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              {[['Customer', detail.user], ['Phone', detail.phone], ['Address', detail.address], ['Payment', detail.payment], ['Vendor', detail.vendor], ['Items', detail.items]].map(([k, v]) => (
                <div key={k} style={{ background: '#F8F9FD', borderRadius: 8, padding: '8px 10px' }}>
                  <div style={{ fontSize: 10, color: '#9090A8', marginBottom: 2 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: '#4A4A68', marginBottom: 6 }}>Update Status</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['Processing', 'Out for Delivery', 'Delivered', 'Cancelled'].map(s => (
                  <Button key={s} size="sm" variant={detail.status === s ? 'primary' : 'default'} onClick={() => updateStatus(detail.id, s)}>{s}</Button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1, background: '#F8F9FD', borderRadius: 8, padding: 10 }}>
                <div style={{ fontSize: 11, color: '#9090A8' }}>Subtotal</div>
                <div style={{ fontWeight: 500 }}>₹{detail.total}</div>
              </div>
              <div style={{ flex: 1, background: '#F8F9FD', borderRadius: 8, padding: 10 }}>
                <div style={{ fontSize: 11, color: '#9090A8' }}>Delivery Fee</div>
                <div style={{ fontWeight: 500 }}>₹0</div>
              </div>
              <div style={{ flex: 1, background: '#E8F8EF', borderRadius: 8, padding: 10 }}>
                <div style={{ fontSize: 11, color: '#085041' }}>Total</div>
                <div style={{ fontWeight: 500, color: '#1E9E4F' }}>₹{detail.total}</div>
              </div>
            </div>
          </>
        )}
      </Modal>

      {/* Add Order Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Manual Order">
        <Alert type="info">POST /api/orders — places an order on behalf of a customer</Alert>
        <FormRow><Input label="Customer Name *" placeholder="Priya Sharma" /><Input label="Phone *" placeholder="9876543210" /></FormRow>
        <Input label="Items" placeholder="Spinach, Tomatoes, Milk" />
        <FormRow><Input label="Total (₹) *" type="number" placeholder="342" /><Select label="Payment Method"><option>UPI</option><option>COD</option><option>Card</option><option>Wallet</option></Select></FormRow>
        <Input label="Delivery Address" placeholder="Sector 21, Hyderabad" />
        <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
          <Button variant="primary" style={{ flex: 1 }} onClick={() => { toast('Order placed successfully!'); setShowAdd(false); }}>Place Order</Button>
          <Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}

// ═══════════════ BOOKINGS ═════════════════════════════════════
export function BookingsPage() {
  const [filter, setFilter]         = useState('All');
  const [bookings, setBookings]     = useState(MOCK.bookings);
  const [showAllocate, setShowAllocate] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [detail, setDetail]         = useState(null);
  const { toast, ToastContainer }   = useToast();

  const tabs = ['All', 'CONFIRMED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

  const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter);

  const allocate = (bookingId, spName) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'ASSIGNED', professional: spName } : b));
    setShowAllocate(false);
    toast(`${spName} allocated to booking ${bookingId}`);
  };

  const updateStatus = (id, status) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    setDetail(null);
    toast(`Booking ${id} → ${status}`);
  };

  const cols = [
    { header: 'Booking', render: r => <span style={{ color: '#7C3AED', fontWeight: 500, cursor: 'pointer' }} onClick={() => setDetail(r)}>{r.id}</span> },
    { header: 'Customer', render: r => <div><div style={{ fontWeight: 500 }}>{r.user}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{r.phone}</div></div> },
    { header: 'Service', key: 'service', style: { fontSize: 12 } },
    { header: 'Professional', render: r => <span style={{ color: r.professional === '—' ? '#9090A8' : '#1A1A2E' }}>{r.professional}</span> },
    { header: 'Slot', key: 'slot', style: { fontSize: 11, color: '#4A4A68' } },
    { header: 'Amount', render: r => <span style={{ fontWeight: 500 }}>₹{r.amount}</span> },
    { header: 'Status', render: r => <StatusBadge status={r.status} /> },
    {
      header: 'Actions', render: r => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button size="sm" variant="ghost" onClick={() => setDetail(r)}>View</Button>
          {r.status === 'CONFIRMED' && (
            <Button size="sm" variant="ghost" onClick={() => { setSelectedBooking(r); setShowAllocate(true); }}>Assign SP</Button>
          )}
        </div>
      )
    },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Service Bookings" subtitle={`${bookings.length} total bookings`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAllocate(true)}><i className="ti ti-user-check" aria-hidden="true" /> Allocate Professional</Button>} />

      <Card>
        <div style={{ marginBottom: 14 }}><FilterTabs tabs={tabs} active={filter} onChange={setFilter} /></div>
        <Table columns={cols} data={filtered} />
      </Card>

      {/* Allocate Modal */}
      <Modal open={showAllocate} onClose={() => setShowAllocate(false)} title="Allocate Service Person">
        <Alert type="info">POST /api/service-persons/allocate — assigns a verified professional to the booking</Alert>
        <Select label="Booking">
          {bookings.filter(b => b.status === 'CONFIRMED').map(b => <option key={b.id} value={b.id}>{b.id} — {b.service} ({b.user})</option>)}
        </Select>
        <Select label="Service Person">
          {MOCK.servicePersons.filter(s => s.status === 'ACTIVE' && s.available).map(s => (
            <option key={s.id} value={s.id}>{s.name} — {s.skills.join(', ')} ⭐{s.rating}</option>
          ))}
        </Select>
        <Select label="Time Slot"><option>Today 09:00 – 10:00</option><option>Today 11:00 – 12:00</option><option>Today 14:00 – 15:00</option><option>Tomorrow 09:00 – 10:00</option></Select>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" style={{ flex: 1 }} onClick={() => allocate(selectedBooking?.id || bookings.find(b => b.status === 'CONFIRMED')?.id, 'Ravi Kumar')}>Allocate</Button>
          <Button style={{ flex: 1 }} onClick={() => setShowAllocate(false)}>Cancel</Button>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={`Booking ${detail?.id}`}>
        {detail && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              {[['Customer', detail.user], ['Service', detail.service], ['Professional', detail.professional], ['Slot', detail.slot], ['Amount', `₹${detail.amount}`], ['Address', detail.address]].map(([k, v]) => (
                <div key={k} style={{ background: '#F8F9FD', borderRadius: 8, padding: '8px 10px' }}>
                  <div style={{ fontSize: 10, color: '#9090A8', marginBottom: 2 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            {detail.otp && <Alert type="info">OTP for this booking: <strong>{detail.otp}</strong> (shared with customer)</Alert>}
            <div style={{ fontSize: 12, color: '#4A4A68', marginBottom: 8 }}>Update Status</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['CONFIRMED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'RESCHEDULED'].map(s => (
                <Button key={s} size="sm" variant={detail.status === s ? 'primary' : 'default'} onClick={() => updateStatus(detail.id, s)}>{s.replace('_', ' ')}</Button>
              ))}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

// ═══════════════ CATEGORIES ═══════════════════════════════════
export function CategoriesPage() {
  const [categories, setCategories] = useState(MOCK.categories);
  const [subCats, setSubCats]       = useState(MOCK.subCategories);
  const [showCat, setShowCat]       = useState(false);
  const [showSub, setShowSub]       = useState(false);
  const [editCat, setEditCat]       = useState(null);
  const [form, setForm]             = useState({});
  const { toast, ToastContainer }   = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const saveCategory = () => {
    if (!form.nameEn) { alert('Name required'); return; }
    if (editCat) {
      setCategories(categories.map(c => c.id === editCat.id ? { ...c, ...form } : c));
      toast('Category updated');
    } else {
      setCategories([...categories, { id: Date.now(), ...form, slug: form.nameEn.toLowerCase().replace(/\s/g, '-'), products: 0 }]);
      toast('Category created');
    }
    setShowCat(false); setForm({}); setEditCat(null);
  };

  const saveSub = () => {
    if (!form.nameEn) { alert('Name required'); return; }
    const parent = categories.find(c => c.id === +form.parentId);
    setSubCats([...subCats, { id: Date.now(), nameEn: form.nameEn, nameTe: form.nameTe || '', emoji: form.emoji || '📁', parentId: +form.parentId, parentName: parent?.nameEn || '', productCount: 0 }]);
    toast('Sub-category created');
    setShowSub(false); setForm({});
  };

  const openEdit = (cat) => { setEditCat(cat); setForm({ nameEn: cat.nameEn, nameTe: cat.nameTe, emoji: cat.emoji, colorBg: cat.colorBg, colorText: cat.colorText, type: cat.type }); setShowCat(true); };

  const subCols = [
    { header: 'Name', render: r => <span style={{ fontWeight: 500 }}>{r.emoji} {r.nameEn}</span> },
    { header: 'Telugu', key: 'nameTe', style: { color: '#4A4A68' } },
    { header: 'Parent', key: 'parentName' },
    { header: 'Products', render: r => <Badge color="blue">{r.productCount}</Badge> },
    { header: 'Actions', render: r => <Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /> Edit</Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Categories" subtitle="Manage grocery and service categories"
        action={
          <div style={{ display: 'flex', gap: 8 }}>
            <Button size="sm" onClick={() => { setShowSub(true); setForm({}); }}><i className="ti ti-plus" aria-hidden="true" /> Add Sub-category</Button>
            <Button size="sm" variant="primary" onClick={() => { setShowCat(true); setForm({}); setEditCat(null); }}><i className="ti ti-plus" aria-hidden="true" /> Add Category</Button>
          </div>
        }
      />

      {/* Category grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginBottom: 20 }}>
        {categories.map(cat => (
          <Card key={cat.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 46, height: 46, borderRadius: 10, background: cat.colorBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{cat.emoji}</div>
              <div>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{cat.nameEn}</div>
                <div style={{ fontSize: 11, color: '#9090A8' }}>{cat.nameTe}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '2px 7px', background: '#F8F9FD', border: '0.5px solid #E5E7F0', borderRadius: 10, fontSize: 11, color: '#4A4A68' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: cat.colorText, display: 'inline-block' }} /> {cat.colorBg}
              </span>
              <span style={{ padding: '2px 7px', background: '#F8F9FD', border: '0.5px solid #E5E7F0', borderRadius: 10, fontSize: 11, color: '#4A4A68' }}>{cat.type}</span>
            </div>
            <div style={{ fontSize: 12, color: '#9090A8', marginBottom: 10 }}>{cat.products} products</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <Button size="sm" style={{ flex: 1 }} onClick={() => openEdit(cat)}><i className="ti ti-edit" aria-hidden="true" /> Edit</Button>
              <Button size="sm" style={{ flex: 1 }}>Sub-cats</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Sub-categories table */}
      <Card>
        <CardHeader title="Sub-categories" subtitle={`${subCats.length} sub-categories`} />
        <Table columns={subCols} data={subCats} />
      </Card>

      {/* Category modal */}
      <Modal open={showCat} onClose={() => { setShowCat(false); setForm({}); setEditCat(null); }} title={editCat ? 'Edit Category' : 'Add Category'}>
        <FormRow><Input label="Name (English) *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="Grocery" /><Input label="Name (Telugu)" value={form.nameTe || ''} onChange={f('nameTe')} placeholder="కిరాణా సామాగ్రి" /></FormRow>
        <FormRow><Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🛒" style={{ width: 80 }} /><Input label="Slug" value={form.slug || ''} onChange={f('slug')} placeholder="grocery" /></FormRow>
        <FormRow><Input label="Background Color" value={form.colorBg || '#E8F8EF'} onChange={f('colorBg')} placeholder="#E8F8EF" /><Input label="Text Color" value={form.colorText || '#1E9E4F'} onChange={f('colorText')} placeholder="#1E9E4F" /></FormRow>
        <Select label="Type" value={form.type || 'grocery'} onChange={f('type')}><option value="grocery">Grocery</option><option value="service">Service</option><option value="food">Food</option><option value="pharma">Pharma</option><option value="beauty">Beauty</option></Select>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" style={{ flex: 1 }} onClick={saveCategory}>{editCat ? 'Update' : 'Add Category'}</Button>
          <Button style={{ flex: 1 }} onClick={() => setShowCat(false)}>Cancel</Button>
        </div>
      </Modal>

      {/* Sub-category modal */}
      <Modal open={showSub} onClose={() => setShowSub(false)} title="Add Sub-category">
        <FormRow><Input label="Name (English) *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="Vegetables" /><Input label="Name (Telugu)" value={form.nameTe || ''} onChange={f('nameTe')} placeholder="కూరగాయలు" /></FormRow>
        <FormRow>
          <Select label="Parent Category" value={form.parentId || ''} onChange={f('parentId')}>
            <option value="">Select category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.nameEn}</option>)}
          </Select>
          <Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🥬" style={{ width: 80 }} />
        </FormRow>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" style={{ flex: 1 }} onClick={saveSub}>Add Sub-category</Button>
          <Button style={{ flex: 1 }} onClick={() => setShowSub(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}

// ═══════════════ PRODUCTS ═════════════════════════════════════
export function ProductsPage() {
  const [products, setProducts] = useState(MOCK.products);
  const [search, setSearch]     = useState('');
  const [showAdd, setShowAdd]   = useState(false);
  const [form, setForm]         = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const filtered = products.filter(p =>
    p.nameEn.toLowerCase().includes(search.toLowerCase()) ||
    p.subCat.toLowerCase().includes(search.toLowerCase()) ||
    p.vendor.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id) => {
    setProducts(products.map(p => p.id === id ? { ...p, active: !p.active } : p));
    toast('Product status updated');
  };

  const addProduct = () => {
    if (!form.nameEn || !form.price) { alert('Name and price required'); return; }
    setProducts([...products, { id: Date.now(), nameEn: form.nameEn, nameTe: form.nameTe || '', subCat: form.subCat || 'Vegetables', price: +form.price, mrp: +form.mrp || +form.price, emoji: form.emoji || '📦', stock: +form.stock || 0, tag: form.tag || '', active: true, vendor: 'Fresh Greens', imageUrl: '' }]);
    toast('Product added successfully'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Products" subtitle={`${products.length} products across all vendors`}
        action={<div style={{ display: 'flex', gap: 8 }}><SearchBox value={search} onChange={setSearch} placeholder="Search products…" /><Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Product</Button></div>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: 12 }}>
        {filtered.map(p => (
          <Card key={p.id} style={{ opacity: p.active ? 1 : 0.6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              {p.tag ? <Badge color="green">{p.tag}</Badge> : <span />}
              <div onClick={() => toggle(p.id)} style={{ width: 36, height: 20, borderRadius: 10, cursor: 'pointer', position: 'relative', background: p.active ? '#1E9E4F' : '#D0D3E8', transition: 'background .2s', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: 3, left: p.active ? 19 : 3, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .2s' }} />
              </div>
            </div>
            <div style={{ fontSize: 32, textAlign: 'center', margin: '6px 0' }}>{p.emoji}</div>
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 2 }}>{p.nameEn}</div>
            <div style={{ fontSize: 11, color: '#9090A8', marginBottom: 6 }}>{p.nameTe}</div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
              <Badge color="blue">{p.subCat}</Badge>
              <span style={{ fontSize: 11, color: '#9090A8' }}>Stock: {p.stock}</span>
            </div>
            <div style={{ fontSize: 11, color: '#9090A8', marginBottom: 8 }}>Vendor: {p.vendor}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTop: '0.5px solid #F0F1F8' }}>
              <div>
                <span style={{ fontWeight: 500, fontSize: 16 }}>₹{p.price}</span>
                <span style={{ fontSize: 11, color: '#9090A8', textDecoration: 'line-through', marginLeft: 5 }}>₹{p.mrp}</span>
                {p.mrp > p.price && <span style={{ fontSize: 10, color: '#1E9E4F', marginLeft: 4 }}>{Math.round((1 - p.price / p.mrp) * 100)}% off</span>}
              </div>
              <Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /></Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => { setShowAdd(false); setForm({}); }} title="Add Product">
        <FormRow><Input label="Name (English) *" value={form.nameEn || ''} onChange={f('nameEn')} placeholder="Farm Fresh Spinach" /><Input label="Name (Telugu)" value={form.nameTe || ''} onChange={f('nameTe')} placeholder="తాజా పాలకూర" /></FormRow>
        <FormRow><Input label="Price (₹) *" type="number" value={form.price || ''} onChange={f('price')} placeholder="28" /><Input label="MRP (₹)" type="number" value={form.mrp || ''} onChange={f('mrp')} placeholder="40" /></FormRow>
        <FormRow>
          <Select label="Sub-category" value={form.subCat || ''} onChange={f('subCat')}>
            {MOCK.subCategories.map(s => <option key={s.id} value={s.nameEn}>{s.nameEn}</option>)}
          </Select>
          <Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🥦" style={{ width: 80 }} />
        </FormRow>
        <FormRow><Input label="Tag" value={form.tag || ''} onChange={f('tag')} placeholder="Organic / Fresh / Premium" /><Input label="Stock Qty" type="number" value={form.stock || ''} onChange={f('stock')} placeholder="100" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" style={{ flex: 1 }} onClick={addProduct}>Add Product</Button>
          <Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}
