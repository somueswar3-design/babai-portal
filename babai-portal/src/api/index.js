import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://204.168.159.160:8085/api';

const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('bb_token');
  const lang  = localStorage.getItem('bb_lang') || 'en';
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  cfg.headers['X-Language'] = lang;
  return cfg;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('bb_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── AUTH ────────────────────────────────────────────────
export const authAPI = {
  sendOtp:   (phone)              => api.post('/auth/send-otp', { phone }),
  verifyOtp: (phone, otp, name)   => api.post('/auth/verify-otp', { phone, otp, name }),
  google:    (idToken)            => api.post('/auth/google', { idToken }),
  me:        ()                   => api.get('/auth/me'),
};

// ── DASHBOARD ───────────────────────────────────────────
export const dashAPI = {
  home:        ()                  => api.get('/dashboard'),
  admin:       ()                  => api.get('/dashboard/admin'),
  revenue:     (from, to)         => api.get(`/admin/revenue-report?from=${from}&to=${to}`),
  vendorStats: (id)               => api.get(`/vendors/${id}/stats`),
};

// ── USERS ───────────────────────────────────────────────
export const usersAPI = {
  list:       (params)            => api.get('/users', { params }),
  get:        (id)                => api.get(`/users/${id}`),
  create:     (data)              => api.post('/users', data),
  update:     (id, data)          => api.put(`/users/${id}`, data),
  block:      (id)                => api.put(`/users/${id}/block`),
  unblock:    (id)                => api.put(`/users/${id}/unblock`),
  setLang:    (lang)              => api.put('/users/language', { language: lang }),
  addresses:  (id)                => api.get(`/users/${id}/addresses`),
};

// ── VENDORS ─────────────────────────────────────────────
export const vendorsAPI = {
  list:       (params)            => api.get('/vendors', { params }),
  get:        (id)                => api.get(`/vendors/${id}`),
  register:   (data)              => api.post('/vendors/register', data),
  update:     (id, data)          => api.put(`/vendors/${id}`, data),
  approve:    (id)                => api.put(`/vendors/${id}/approve`),
  reject:     (id, reason)        => api.put(`/vendors/${id}/reject`, { reason }),
  suspend:    (id, reason)        => api.put(`/vendors/${id}/suspend`, { reason }),
  myProfile:  ()                  => api.get('/vendors/my'),
  mapUser:    (data)              => api.post('/vendors/my/users', data),
  removeUser: (userId)            => api.delete(`/vendors/my/users/${userId}`),
  documents:  (id)                => api.get(`/vendors/${id}/documents`),
  payouts:    (id)                => api.get(`/vendors/${id}/payouts`),
  createPayout: (id, data)        => api.post(`/vendors/${id}/payouts`, data),
  bank:       (data)              => api.put('/vendors/my/bank', data),
};

// ── VENDOR PLANS ────────────────────────────────────────
export const plansAPI = {
  list:       ()                  => api.get('/vendor-plans'),
  get:        (id)                => api.get(`/vendor-plans/${id}`),
  create:     (data)              => api.post('/vendor-plans', data),
  update:     (id, data)          => api.put(`/vendor-plans/${id}`, data),
  delete:     (id)                => api.delete(`/vendor-plans/${id}`),
  subscribe:  (data)              => api.post('/vendor-plans/subscribe', data),
  myPlan:     ()                  => api.get('/vendor-plans/my'),
};

// ── CATEGORIES ──────────────────────────────────────────
export const catsAPI = {
  list:        (params)           => api.get('/categories', { params }),
  get:         (id)               => api.get(`/categories/${id}`),
  create:      (data)             => api.post('/categories', data),
  update:      (id, data)         => api.put(`/categories/${id}`, data),
  delete:      (id)               => api.delete(`/categories/${id}`),
  subList:     (catId)            => api.get(`/categories/${catId}/sub-categories`),
  subCreate:   (catId, data)      => api.post(`/categories/${catId}/sub-categories`, data),
  subUpdate:   (catId, subId, d)  => api.put(`/categories/${catId}/sub-categories/${subId}`, d),
};

// ── PRODUCTS ────────────────────────────────────────────
export const productsAPI = {
  list:       (params)            => api.get('/products', { params }),
  get:        (id)                => api.get(`/products/${id}`),
  create:     (data)              => api.post('/products', data),
  update:     (id, data)          => api.put(`/products/${id}`, data),
  delete:     (id)                => api.delete(`/products/${id}`),
  toggleActive: (id)              => api.put(`/products/${id}/toggle-active`),
  vendorList: (params)            => api.get('/vendors/my/products', { params }),
  vendorCreate: (data)            => api.post('/vendors/my/products', data),
};

// ── SERVICES ────────────────────────────────────────────
export const servicesAPI = {
  list:       (params)            => api.get('/services', { params }),
  get:        (id)                => api.get(`/services/${id}`),
  create:     (data)              => api.post('/services', data),
  update:     (id, data)          => api.put(`/services/${id}`, data),
  delete:     (id)                => api.delete(`/services/${id}`),
  toggleActive: (id)              => api.put(`/services/${id}/toggle-active`),
  slots:      (id, date)          => api.get(`/services/${id}/available-slots?date=${date}`),
  bookings:   (params)            => api.get('/services/bookings', { params }),
  booking:    (id)                => api.get(`/services/bookings/${id}`),
  updateStatus: (id, status)      => api.put(`/services/bookings/${id}/status`, { status }),
  cancel:     (id, reason)        => api.put(`/services/bookings/${id}/cancel`, { reason }),
  reschedule: (id, data)          => api.put(`/services/bookings/${id}/reschedule`, data),
  statusLog:  (id)                => api.get(`/services/bookings/${id}/status-log`),
};

// ── SERVICE PERSONS ─────────────────────────────────────
export const spAPI = {
  list:           (params)        => api.get('/service-persons', { params }),
  get:            (id)            => api.get(`/service-persons/${id}`),
  register:       (data)          => api.post('/service-persons/register', data),
  approve:        (id)            => api.put(`/service-persons/${id}/approve`),
  verify:         (id)            => api.put(`/service-persons/${id}/verify`),
  setPayment:     (id, data)      => api.put(`/service-persons/${id}/payment-config`, data),
  allocate:       (data)          => api.post('/service-persons/allocate', data),
  payout:         (id, data)      => api.post(`/service-persons/${id}/payout`, data),
  earnings:       (id)            => api.get(`/service-persons/${id}/earnings`),
  myBookings:     (params)        => api.get('/service-persons/me/bookings', { params }),
  mySlots:        ()              => api.get('/service-persons/me/slots'),
  createSlots:    (data)          => api.post('/service-persons/me/slots/bulk', data),
  addSkill:       (data)          => api.post('/service-persons/me/skills', data),
  startJob:       (id, otp)       => api.put(`/service-persons/me/bookings/${id}/start`, { otp }),
  completeJob:    (id, data)      => api.put(`/service-persons/me/bookings/${id}/complete`, data),
};

// ── SERVICE PACKS ───────────────────────────────────────
export const packsAPI = {
  list:       (params)            => api.get('/service-packs', { params }),
  create:     (data)              => api.post('/service-packs', data),
  update:     (id, data)          => api.put(`/service-packs/${id}`, data),
  delete:     (id)                => api.delete(`/service-packs/${id}`),
};

// ── DELIVERY BOYS ────────────────────────────────────────
export const deliveryAPI = {
  list:       (params)            => api.get('/delivery-boys', { params }),
  get:        (id)                => api.get(`/delivery-boys/${id}`),
  register:   (data)              => api.post('/delivery-boys/register', data),
  approve:    (id)                => api.put(`/delivery-boys/${id}/approve`),
  suspend:    (id)                => api.put(`/delivery-boys/${id}/suspend`),
  assign:     (data)              => api.post('/delivery-boys/assign', data),
  payout:     (id, data)          => api.post(`/delivery-boys/${id}/payout`, data),
  myAssignments: (params)         => api.get('/delivery-boys/me/assignments', { params }),
  setOnline:  (online)            => api.put('/delivery-boys/me/online', { isOnline: online }),
  updateLoc:  (lat, lng)          => api.put('/delivery-boys/me/location', { lat, lng }),
};

// ── ORDERS ──────────────────────────────────────────────
export const ordersAPI = {
  list:       (params)            => api.get('/orders', { params }),
  get:        (id)                => api.get(`/orders/${id}`),
  create:     (data)              => api.post('/orders', data),
  cancel:     (id, reason)        => api.put(`/orders/${id}/cancel`, { reason }),
  vendorOrders: (params)          => api.get('/vendors/my/orders', { params }),
};

// ── OFFERS & PROMOS ─────────────────────────────────────
export const offersAPI = {
  list:       (params)            => api.get('/offers', { params }),
  create:     (data)              => api.post('/offers', data),
  update:     (id, data)          => api.put(`/offers/${id}`, data),
  delete:     (id)                => api.delete(`/offers/${id}`),
  toggleActive: (id)              => api.put(`/offers/${id}/toggle-active`),
};
export const promosAPI = {
  list:       (params)            => api.get('/promo-codes', { params }),
  create:     (data)              => api.post('/promo-codes', data),
  update:     (id, data)          => api.put(`/promo-codes/${id}`, data),
  delete:     (id)                => api.delete(`/promo-codes/${id}`),
  validate:   (data)              => api.post('/promo-codes/validate', data),
};

// ── PINCODE ─────────────────────────────────────────────
export const pincodeAPI = {
  list:       ()                  => api.get('/pincodes'),
  check:      (pin)               => api.get(`/pincode/check?pincode=${pin}`),
  create:     (data)              => api.post('/pincodes', data),
  delete:     (id)                => api.delete(`/pincodes/${id}`),
};

// ── TRANSLATIONS ────────────────────────────────────────
export const transAPI = {
  list:       (params)            => api.get('/translations', { params }),
  update:     (key, data)         => api.put(`/translations/${key}`, data),
  create:     (data)              => api.post('/translations', data),
};

// ── ADMIN ───────────────────────────────────────────────
export const adminAPI = {
  createAdmin:     (data)         => api.post('/admin/users', data),
  adminList:       ()             => api.get('/admin/users'),
  settings:        ()             => api.get('/admin/platform-settings'),
  updateSetting:   (key, value)   => api.put(`/admin/platform-settings/${key}`, { value }),
  sendNotification:(data)         => api.post('/admin/send-notification', data),
  revenueReport:   (from, to)     => api.get(`/admin/revenue-report?from=${from}&to=${to}`),
  auditLogs:       (params)       => api.get('/logs/booking-status', { params }),
  deliveryLogs:    (params)       => api.get('/logs/delivery', { params }),
  promoLogs:       (params)       => api.get('/logs/promo-usage', { params }),
};

// ── UPLOAD ──────────────────────────────────────────────
export const uploadAPI = {
  image: (file, folder = 'general') => {
    const fd = new FormData();
    fd.append('file', file);
    return api.post(`/upload/image?folder=${folder}`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
