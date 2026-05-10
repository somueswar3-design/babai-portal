import React, { useState } from 'react';
import { MOCK } from '../../api/mockData';
import { Card, CardHeader, Table, Badge, Button, FilterTabs, SearchBox, Modal, Input, Select, FormRow, Toggle, useToast, Alert } from '../../components/ui';
import { PageHeader } from '../../components/layout';

// ═══════════════ OFFERS ═══════════════════════════════════════
export function OffersPage() {
  const [offers, setOffers]   = useState(MOCK.offers);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const toggleOffer = id => { setOffers(offers.map(o => o.id === id ? { ...o, active: !o.active } : o)); toast('Offer updated'); };
  const addOffer = () => {
    if (!form.titleEn) { alert('Title required'); return; }
    setOffers([...offers, { id: Date.now(), titleEn: form.titleEn, titleTe: form.titleTe || '', type: form.type || 'PERCENT', value: +form.value || 0, minOrder: +form.minOrder || 0, maxDiscount: +form.maxDiscount || 0, validTill: form.validTill || '', emoji: form.emoji || '🎉', color: form.color || '#E8420A', active: true, usageCount: 0 }]);
    toast('Offer created — POST /api/offers'); setShowAdd(false); setForm({});
  };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Offers" subtitle={`${offers.filter(o => o.active).length} active offers`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Create Offer</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 12 }}>
        {offers.map(o => (
          <Card key={o.id} style={{ opacity: o.active ? 1 : 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: o.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{o.emoji}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 500, fontSize: 13 }}>{o.titleEn}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{o.titleTe}</div></div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge color="gray">{o.type}</Badge>
              <span style={{ fontWeight: 500, fontSize: 14, color: o.color }}>{o.type === 'PERCENT' ? `${o.value}% OFF` : o.type === 'FLAT' ? `₹${o.value} OFF` : 'FREE DEL'}</span>
              <Badge color="gray">Min ₹{o.minOrder}</Badge>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: '#9090A8' }}>Valid till {o.validTill} · {o.usageCount} used</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /> Edit</Button>
              <Toggle checked={o.active} onChange={() => toggleOffer(o.id)} />
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create Offer">
        <FormRow><Input label="Title (EN) *" value={form.titleEn || ''} onChange={f('titleEn')} placeholder="Monsoon Fresh Sale" /><Input label="Title (TE)" value={form.titleTe || ''} onChange={f('titleTe')} placeholder="వర్షాకాల సేల్" /></FormRow>
        <FormRow><Select label="Offer Type" value={form.type || 'PERCENT'} onChange={f('type')}><option value="PERCENT">Percent Off</option><option value="FLAT">Flat Off</option><option value="BOGO">Buy 1 Get 1</option><option value="FREE_DELIVERY">Free Delivery</option></Select><Input label="Discount Value" type="number" value={form.value || ''} onChange={f('value')} placeholder="30" /></FormRow>
        <FormRow><Input label="Min Order (₹)" type="number" value={form.minOrder || ''} onChange={f('minOrder')} placeholder="199" /><Input label="Max Discount (₹)" type="number" value={form.maxDiscount || ''} onChange={f('maxDiscount')} placeholder="100" /></FormRow>
        <FormRow><Input label="Valid Till" value={form.validTill || ''} onChange={f('validTill')} placeholder="2025-06-30" /><Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="🎉" style={{ width: 70 }} /></FormRow>
        <Input label="Accent Color" value={form.color || '#E8420A'} onChange={f('color')} placeholder="#E8420A" />
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addOffer}>Create</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ PROMO CODES ══════════════════════════════════
export function PromoCodesPage() {
  const [promos, setPromos]   = useState(MOCK.promos);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const togglePromo = id => { setPromos(promos.map(p => p.id === id ? { ...p, active: !p.active } : p)); toast('Promo updated'); };
  const addPromo = () => {
    if (!form.code || !form.titleEn) { alert('Code and title required'); return; }
    setPromos([...promos, { id: Date.now(), code: form.code.toUpperCase(), titleEn: form.titleEn, titleTe: form.titleTe || '', type: form.type || 'PERCENT', value: +form.value || 0, minOrder: +form.minOrder || 0, maxDiscount: +form.maxDiscount || 0, uses: 0, limit: +form.limit || 1000, applicable: form.applicable || 'ALL', active: true, color: '#E8420A' }]);
    toast('Promo created — POST /api/promo-codes'); setShowAdd(false); setForm({});
  };

  const copy = code => { navigator.clipboard?.writeText(code); toast(`Copied: ${code}`); };

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Promo Codes" subtitle={`${promos.filter(p => p.active).length} active codes`}
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Create Promo</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 12 }}>
        {promos.map(p => (
          <Card key={p.id} style={{ opacity: p.active ? 1 : 0.6, borderTop: `3px solid ${p.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 500, letterSpacing: 2, color: p.color }}>{p.code}</span>
                <button onClick={() => copy(p.code)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, color: '#9090A8' }}><i className="ti ti-copy" style={{ fontSize: 14 }} aria-hidden="true" /></button>
              </div>
              <Toggle checked={p.active} onChange={() => togglePromo(p.id)} />
            </div>
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 4 }}>{p.titleEn}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge color="gray">{p.type}</Badge>
              <span style={{ fontSize: 13, fontWeight: 500, color: p.color }}>{p.type === 'PERCENT' ? `${p.value}% OFF` : p.type === 'FLAT' ? `₹${p.value} OFF` : 'FREE DEL'}</span>
              <Badge color="gray">Min ₹{p.minOrder}</Badge>
              <Badge color="purple">{p.applicable}</Badge>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9090A8', alignItems: 'center' }}>
              <span>{p.uses.toLocaleString()} used / {p.limit.toLocaleString()}</span>
              <div style={{ background: '#F8F9FD', borderRadius: 20, height: 6, width: 80, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: p.color, width: `${Math.min(100, Math.round(p.uses / p.limit * 100))}%`, borderRadius: 20 }} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create Promo Code">
        <FormRow><Input label="Code *" value={form.code || ''} onChange={f('code')} placeholder="SAVE50" /><Input label="Title (EN) *" value={form.titleEn || ''} onChange={f('titleEn')} placeholder="Monsoon Sale" /></FormRow>
        <Input label="Title (Telugu)" value={form.titleTe || ''} onChange={f('titleTe')} placeholder="వర్షాకాల సేల్" />
        <FormRow><Select label="Discount Type" value={form.type || 'PERCENT'} onChange={f('type')}><option value="PERCENT">Percent</option><option value="FLAT">Flat</option><option value="FREE_DELIVERY">Free Delivery</option></Select><Input label="Discount Value" type="number" value={form.value || ''} onChange={f('value')} placeholder="20" /></FormRow>
        <FormRow><Input label="Min Order (₹)" type="number" value={form.minOrder || ''} onChange={f('minOrder')} /><Input label="Max Discount (₹)" type="number" value={form.maxDiscount || ''} onChange={f('maxDiscount')} /></FormRow>
        <FormRow><Select label="Applicable On" value={form.applicable || 'ALL'} onChange={f('applicable')}><option>ALL</option><option>GROCERY</option><option>SERVICES</option><option>FIRST_ORDER</option></Select><Input label="Usage Limit" type="number" value={form.limit || ''} onChange={f('limit')} placeholder="1000" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addPromo}>Create</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ VENDOR PLANS ═════════════════════════════════
export function VendorPlansPage() {
  const [plans, setPlans]     = useState(MOCK.plans);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const addPlan = () => {
    if (!form.name) { alert('Plan name required'); return; }
    setPlans([...plans, { id: Date.now(), name: form.name, code: (form.code || form.name).toUpperCase(), price: +form.price || 0, commission: +form.commission || 15, maxProducts: +form.maxProducts || 100, maxDeliveryBoys: +form.maxDeliveryBoys || 3, canCreateOffers: false, canCreatePromos: false, canFeaturedListing: false, hasAnalytics: false, color: form.color || '#1A56DB', emoji: form.emoji || '📦', description: form.description || '' }]);
    toast('Plan created — POST /api/vendor-plans'); setShowAdd(false); setForm({});
  };

  const features = (p) => [
    [p.commission + '% commission', 'ti-percent'],
    [p.maxProducts === 99999 ? 'Unlimited products' : p.maxProducts + ' products', 'ti-shopping-cart'],
    [p.maxDeliveryBoys + ' delivery boys', 'ti-bike'],
    [p.canCreateOffers ? 'Create offers' : 'No offers', 'ti-gift'],
    [p.canCreatePromos ? 'Promo codes' : 'No promo codes', 'ti-ticket'],
    [p.hasAnalytics ? 'Full analytics' : 'Basic stats', 'ti-chart-bar'],
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Vendor Plans" subtitle="Subscription plans for vendor partners"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Plan</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12 }}>
        {plans.map(p => (
          <Card key={p.id} style={{ border: p.popular ? `2px solid ${p.color}` : '0.5px solid #E5E7F0' }}>
            {p.popular && <div style={{ background: '#FFF0EB', color: '#C2340A', fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 8, marginBottom: 10, display: 'inline-block' }}>Most Popular</div>}
            <div style={{ fontSize: 26, marginBottom: 6 }}>{p.emoji}</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: p.color, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 13, color: '#9090A8', marginBottom: 10 }}>{p.description}</div>
            <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 10 }}>
              {p.price === 0 ? 'Free' : `₹${p.price.toLocaleString()}`}
              {p.price > 0 && <span style={{ fontSize: 12, color: '#9090A8', fontWeight: 400 }}>/mo</span>}
            </div>
            <div style={{ borderTop: '0.5px solid #F0F1F8', paddingTop: 10 }}>
              {features(p).map(([t, ic]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 0', fontSize: 12, color: '#4A4A68' }}>
                  <i className={`ti ${ic}`} style={{ fontSize: 14, color: p.color }} aria-hidden="true" />
                  {t}
                </div>
              ))}
            </div>
            <Button size="sm" style={{ width: '100%', marginTop: 12 }}><i className="ti ti-edit" aria-hidden="true" /> Edit Plan</Button>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Vendor Plan">
        <FormRow><Input label="Plan Name *" value={form.name || ''} onChange={f('name')} placeholder="Pro" /><Input label="Code" value={form.code || ''} onChange={f('code')} placeholder="PRO" /></FormRow>
        <Input label="Description" value={form.description || ''} onChange={f('description')} placeholder="Best for established stores" />
        <FormRow><Input label="Price / month (₹)" type="number" value={form.price || ''} onChange={f('price')} placeholder="1499" /><Input label="Commission %" type="number" value={form.commission || ''} onChange={f('commission')} placeholder="10" /></FormRow>
        <FormRow><Input label="Max Products" type="number" value={form.maxProducts || ''} onChange={f('maxProducts')} placeholder="500" /><Input label="Max Delivery Boys" type="number" value={form.maxDeliveryBoys || ''} onChange={f('maxDeliveryBoys')} placeholder="10" /></FormRow>
        <FormRow><Input label="Color" value={form.color || '#E8420A'} onChange={f('color')} placeholder="#E8420A" /><Input label="Emoji" value={form.emoji || ''} onChange={f('emoji')} placeholder="⭐" style={{ width: 70 }} /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addPlan}>Add Plan</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ PINCODES ═════════════════════════════════════
export function PincodesPage() {
  const [pins, setPins]       = useState(MOCK.pincodes);
  const [showAdd, setShowAdd] = useState(false);
  const [checkPin, setCheckPin] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const toggle = id => { setPins(pins.map(p => p.id === id ? { ...p, active: !p.active } : p)); toast('Pincode updated'); };

  const doCheck = () => {
    const found = pins.find(p => p.pincode === checkPin);
    setCheckResult(found ? { serviceable: found.active, ...found } : { serviceable: false, message: 'No vendor serves this pincode' });
  };

  const addPin = () => {
    if (!form.pincode || !form.city) { alert('Pincode and city required'); return; }
    setPins([...pins, { id: Date.now(), pincode: form.pincode, city: form.city, state: form.state || '', area: form.area || '', deliveryEta: +form.eta || 20, active: true }]);
    toast('Pincode added — POST /api/pincodes'); setShowAdd(false); setForm({});
  };

  const cols = [
    { header: 'Pincode', render: r => <span style={{ fontFamily: 'monospace', fontWeight: 500 }}>{r.pincode}</span> },
    { header: 'Area', key: 'area' },
    { header: 'City', key: 'city' },
    { header: 'State', key: 'state' },
    { header: 'ETA (min)', render: r => <Badge color="blue">{r.deliveryEta} min</Badge> },
    { header: 'Active', render: r => <Toggle checked={r.active} onChange={() => toggle(r.id)} /> },
    { header: 'Actions', render: r => <Button size="sm" variant="ghost"><i className="ti ti-trash" aria-hidden="true" /></Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Pincodes" subtitle="Manage serviceable pincodes"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Pincode</Button>} />

      <Card style={{ marginBottom: 14 }}>
        <CardHeader title="Serviceability checker" subtitle="Test GET /api/pincode/check?pincode=..." />
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <Input label="Enter pincode to test" value={checkPin} onChange={e => setCheckPin(e.target.value)} placeholder="500081" style={{ flex: 1 }} />
          <Button onClick={doCheck} style={{ marginBottom: 12 }}>Check</Button>
        </div>
        {checkResult && (
          <div style={{ padding: '10px 14px', borderRadius: 8, background: checkResult.serviceable ? '#E8F8EF' : '#FFF0F0', border: `0.5px solid ${checkResult.serviceable ? '#1E9E4F' : '#EF4444'}`, fontSize: 13 }}>
            {checkResult.serviceable
              ? <><strong style={{ color: '#085041' }}>Serviceable!</strong> {checkResult.area}, {checkResult.city} — ETA: <strong>{checkResult.deliveryEta} minutes</strong></>
              : <><strong style={{ color: '#991B1B' }}>Not serviceable.</strong> {checkResult.message}</>}
          </div>
        )}
      </Card>

      <Card><Table columns={cols} data={pins} /></Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Pincode">
        <FormRow><Input label="Pincode *" value={form.pincode || ''} onChange={f('pincode')} placeholder="500081" /><Input label="Area" value={form.area || ''} onChange={f('area')} placeholder="Banjara Hills" /></FormRow>
        <FormRow><Input label="City *" value={form.city || ''} onChange={f('city')} placeholder="Hyderabad" /><Input label="State" value={form.state || ''} onChange={f('state')} placeholder="Telangana" /></FormRow>
        <Input label="Delivery ETA (minutes)" type="number" value={form.eta || ''} onChange={f('eta')} placeholder="15" />
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addPin}>Add</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ TRANSLATIONS ═════════════════════════════════
export function TranslationsPage() {
  const [trans, setTrans]     = useState(MOCK.translations);
  const [lang, setLang]       = useState('en');
  const [group, setGroup]     = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const groups = ['All', ...new Set(trans.map(t => t.group))];
  const filtered = trans.filter(t => group === 'All' || t.group === group);

  const saveEdit = () => {
    setTrans(trans.map(t => t.key === editing ? { ...t, [lang]: form.value } : t));
    toast(`PUT /api/translations/${editing}`); setEditing(null); setForm({});
  };

  const addKey = () => {
    if (!form.key || !form.en) { alert('Key and English value required'); return; }
    setTrans([...trans, { key: form.key, group: form.group || 'common', en: form.en, te: form.te || '' }]);
    toast('Translation key added'); setShowAdd(false); setForm({});
  };

  const cols = [
    { header: 'Group', render: r => <Badge color="purple">{r.group}</Badge> },
    { header: 'Key', render: r => <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#1A56DB' }}>{r.key}</span> },
    { header: lang === 'en' ? 'English Value' : 'Telugu Value', render: r => (
      editing === r.key ? (
        <div style={{ display: 'flex', gap: 6 }}>
          <input defaultValue={r[lang]} onChange={f('value')} style={{ flex: 1, padding: '4px 8px', fontSize: 12, border: '0.5px solid #D0D3E8', borderRadius: 6, outline: 'none', fontFamily: 'inherit' }} />
          <Button size="sm" variant="success" onClick={saveEdit}><i className="ti ti-check" aria-hidden="true" /></Button>
          <Button size="sm" onClick={() => setEditing(null)}><i className="ti ti-x" aria-hidden="true" /></Button>
        </div>
      ) : <span style={{ cursor: 'text' }} onDoubleClick={() => { setEditing(r.key); setForm({ value: r[lang] }); }}>{r[lang] || <span style={{ color: '#9090A8', fontStyle: 'italic' }}>— not set —</span>}</span>
    )},
    { header: '', render: r => <Button size="sm" variant="ghost" onClick={() => { setEditing(r.key); setForm({ value: r[lang] }); }}><i className="ti ti-edit" aria-hidden="true" /></Button> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Translations" subtitle="EN / TE language keys for the mobile app"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Key</Button>} />

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        {['en', 'te'].map(l => (
          <button key={l} onClick={() => setLang(l)} style={{ padding: '5px 14px', borderRadius: 8, fontFamily: 'inherit', fontSize: 12, cursor: 'pointer', border: `0.5px solid ${lang === l ? '#E8420A' : '#E5E7F0'}`, background: lang === l ? '#FFF0EB' : '#F8F9FD', color: lang === l ? '#C2340A' : '#4A4A68', fontWeight: lang === l ? 500 : 400 }}>
            {l === 'en' ? 'English (EN)' : 'Telugu (TE)'}
          </button>
        ))}
        <select value={group} onChange={e => setGroup(e.target.value)} style={{ padding: '5px 10px', fontSize: 12, border: '0.5px solid #D0D3E8', borderRadius: 8, background: '#F8F9FD', fontFamily: 'inherit', color: '#1A1A2E', outline: 'none' }}>
          {groups.map(g => <option key={g}>{g}</option>)}
        </select>
        <span style={{ fontSize: 12, color: '#9090A8' }}>{filtered.length} keys</span>
      </div>

      <Alert type="info">Double-click any value to edit it inline. Changes call PUT /api/translations/{'{key}'}.</Alert>
      <Card><Table columns={cols} data={filtered} /></Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Translation Key">
        <FormRow><Select label="Group" value={form.group || 'common'} onChange={f('group')}><option>common</option><option>auth</option><option>home</option><option>cart</option><option>booking</option><option>payment</option><option>status</option><option>errors</option></Select><Input label="Key *" value={form.key || ''} onChange={f('key')} placeholder="common.save" /></FormRow>
        <FormRow><Input label="English Value *" value={form.en || ''} onChange={f('en')} placeholder="Save" /><Input label="Telugu Value" value={form.te || ''} onChange={f('te')} placeholder="సేవ్ చేయి" /></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addKey}>Add Key</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}

// ═══════════════ SETTINGS ═════════════════════════════════════
export function SettingsPage() {
  const [settings, setSettings] = useState(MOCK.settings);
  const { toast, ToastContainer } = useToast();

  const toggleSetting = key => setSettings(settings.map(s => s.key === key ? { ...s, value: s.value === 'true' ? 'false' : 'true' } : s));
  const updateSetting = (key, val) => setSettings(settings.map(s => s.key === key ? { ...s, value: val } : s));
  const save = () => toast('Settings saved — PUT /api/admin/platform-settings/{key}');

  const toggles  = settings.filter(s => s.type === 'toggle');
  const numbers  = settings.filter(s => s.type === 'number');

  const colorDefs = [
    ['#E8420A', 'Brand Orange', 'Primary CTAs, ADD button, cart bar'],
    ['#1E9E4F', 'Green', 'Success, verified, savings'],
    ['#1A56DB', 'Blue', 'Services, UPI, info'],
    ['#F59E0B', 'Amber', 'Ratings, warnings'],
    ['#7C3AED', 'Purple', 'Coupons, packs, wallet'],
    ['#D63FAF', 'Pink', 'Beauty category'],
    ['#1A1A2E', 'Dark Navy', 'Headers, sidebar bg'],
    ['#F4F5FA', 'Background', 'App page background'],
    ['#E5E7F0', 'Border', 'Card borders, dividers'],
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Settings" subtitle="Platform-wide configuration" action={<Button variant="primary" size="sm" onClick={save}><i className="ti ti-check" aria-hidden="true" /> Save All</Button>} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Card>
          <CardHeader title="App toggles" subtitle="Feature flags — PUT /api/admin/platform-settings/{key}" />
          {toggles.map(s => (
            <div key={s.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '0.5px solid #F0F1F8' }}>
              <div><div style={{ fontSize: 13, fontWeight: 500 }}>{s.label}</div><div style={{ fontSize: 11, color: '#9090A8', marginTop: 2, fontFamily: 'monospace' }}>{s.key}</div></div>
              <Toggle checked={s.value === 'true'} onChange={() => toggleSetting(s.key)} />
            </div>
          ))}
        </Card>

        <Card>
          <CardHeader title="Business rules" />
          {numbers.map(s => (
            <div key={s.key} style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 500, color: '#4A4A68', marginBottom: 4 }}>{s.label}</label>
              <input type="number" value={s.value} onChange={e => updateSetting(s.key, e.target.value)}
                style={{ width: '100%', padding: '7px 10px', fontSize: 12, background: '#F8F9FD', border: '0.5px solid #D0D3E8', borderRadius: 8, outline: 'none', fontFamily: 'inherit', color: '#1A1A2E' }} />
            </div>
          ))}
          <Button variant="primary" style={{ width: '100%' }} onClick={save}>Save rules</Button>
        </Card>

        <Card>
          <CardHeader title="Colour system reference" />
          {colorDefs.map(([hex, name, use]) => (
            <div key={hex} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '0.5px solid #F0F1F8' }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: hex, border: '0.5px solid #E5E7F0', flexShrink: 0 }} />
              <div style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 500, color: '#1A56DB', minWidth: 70 }}>{hex}</div>
              <div><div style={{ fontSize: 12, fontWeight: 500 }}>{name}</div><div style={{ fontSize: 11, color: '#9090A8' }}>{use}</div></div>
            </div>
          ))}
        </Card>

        <Card>
          <CardHeader title="Admin profile" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#F8F9FD', borderRadius: 10, marginBottom: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#FFF0EB', color: '#C2340A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, fontSize: 14 }}>A</div>
            <div><div style={{ fontWeight: 500 }}>Admin Babai</div><div style={{ fontSize: 12, color: '#9090A8' }}>admin@babai.com</div></div>
          </div>
          <Input label="Name" defaultValue="Admin Babai" />
          <Input label="Email" type="email" defaultValue="admin@babai.com" />
          <Input label="New Password" type="password" placeholder="Leave blank to keep current" />
          <Button variant="primary" style={{ width: '100%' }} onClick={() => toast('Profile saved')}>Save profile</Button>
        </Card>
      </div>
    </div>
  );
}

// ═══════════════ AUDIT LOGS ═══════════════════════════════════
export function AuditLogsPage() {
  const logs = [
    { id: 1, type: 'BOOKING', entity: '#SB1042', event: 'CONFIRMED → IN_PROGRESS', by: 'Ravi Kumar', time: '2m ago', ip: '192.168.1.1' },
    { id: 2, type: 'ORDER', entity: '#BB2847', event: 'Processing → Delivered', by: 'Suresh Kumar (DB)', time: '8m ago', ip: '10.0.0.2' },
    { id: 3, type: 'VENDOR', entity: 'Fresh Greens', event: 'PENDING → APPROVED', by: 'Admin Babai', time: '1h ago', ip: '127.0.0.1' },
    { id: 4, type: 'PROMO', entity: 'BABAI1', event: 'Used by Priya Sharma, ₹150 discount', by: 'System', time: '2h ago', ip: '' },
    { id: 5, type: 'USER', entity: 'Suresh Babu', event: 'Account blocked', by: 'Admin Babai', time: '1d ago', ip: '127.0.0.1' },
    { id: 6, type: 'SP', entity: 'Venkat Babu', event: 'PENDING → ACTIVE (verified)', by: 'Admin Babai', time: '2d ago', ip: '127.0.0.1' },
  ];
  const typeColor = { BOOKING: 'purple', ORDER: 'blue', VENDOR: 'green', PROMO: 'orange', USER: 'red', SP: 'amber' };
  const cols = [
    { header: 'Type', render: r => <Badge color={typeColor[r.type]}>{r.type}</Badge> },
    { header: 'Entity', render: r => <span style={{ fontWeight: 500 }}>{r.entity}</span> },
    { header: 'Event', key: 'event', style: { fontSize: 12 } },
    { header: 'By', key: 'by', style: { color: '#4A4A68', fontSize: 12 } },
    { header: 'Time', key: 'time', style: { color: '#9090A8', fontSize: 11 } },
  ];
  return (
    <div>
      <PageHeader title="Audit Logs" subtitle="GET /api/logs/booking-status | /api/logs/delivery | /api/logs/promo-usage" />
      <Alert type="info">All booking status changes, vendor approvals, promo usages and delivery GPS logs are stored. Use filters to query specific events.</Alert>
      <Card><Table columns={cols} data={logs} /></Card>
    </div>
  );
}

// ═══════════════ ADMIN USERS ══════════════════════════════════
export function AdminUsersPage() {
  const [admins, setAdmins]   = useState(MOCK.adminUsers);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm]       = useState({});
  const { toast, ToastContainer } = useToast();

  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const addAdmin = () => {
    if (!form.name || !form.phone) { alert('Name & phone required'); return; }
    setAdmins([...admins, { id: Date.now(), name: form.name, email: form.email || '', phone: form.phone, role: form.role || 'Support', active: true, created: 'May 2025' }]);
    toast('Admin user created — POST /api/admin/users'); setShowAdd(false); setForm({});
  };

  const cols = [
    { header: 'Name', render: r => <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFF0EB', color: '#C2340A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500 }}>{r.name[0]}</div><span style={{ fontWeight: 500 }}>{r.name}</span></div> },
    { header: 'Email', key: 'email', style: { color: '#4A4A68', fontSize: 12 } },
    { header: 'Phone', key: 'phone', style: { fontSize: 12 } },
    { header: 'Role', render: r => <Badge color={r.role === 'SuperAdmin' ? 'red' : r.role === 'Admin' ? 'orange' : 'gray'}>{r.role}</Badge> },
    { header: 'Created', key: 'created', style: { color: '#9090A8', fontSize: 11 } },
    { header: 'Status', render: r => <Badge color={r.active ? 'green' : 'red'}>{r.active ? 'Active' : 'Inactive'}</Badge> },
    { header: 'Actions', render: r => <div style={{ display: 'flex', gap: 4 }}><Button size="sm" variant="ghost"><i className="ti ti-edit" aria-hidden="true" /></Button><Button size="sm" variant="ghost"><i className="ti ti-trash" aria-hidden="true" /></Button></div> },
  ];

  return (
    <div>
      <ToastContainer />
      <PageHeader title="Admin Users" subtitle="Manage portal access — POST /api/admin/users"
        action={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}><i className="ti ti-plus" aria-hidden="true" /> Add Admin</Button>} />
      <Card><Table columns={cols} data={admins} /></Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create Admin User">
        <Alert type="info">POST /api/admin/users — roles: SuperAdmin | Admin | Manager | Support | Analyst</Alert>
        <FormRow><Input label="Name *" value={form.name || ''} onChange={f('name')} placeholder="Support Agent" /><Input label="Phone *" value={form.phone || ''} onChange={f('phone')} placeholder="9876543210" /></FormRow>
        <FormRow><Input label="Email" value={form.email || ''} onChange={f('email')} placeholder="support@babai.com" /><Select label="Role" value={form.role || 'Support'} onChange={f('role')}><option>SuperAdmin</option><option>Admin</option><option>Manager</option><option>Support</option><option>Analyst</option></Select></FormRow>
        <div style={{ display: 'flex', gap: 8 }}><Button variant="primary" style={{ flex: 1 }} onClick={addAdmin}>Create</Button><Button style={{ flex: 1 }} onClick={() => setShowAdd(false)}>Cancel</Button></div>
      </Modal>
    </div>
  );
}
