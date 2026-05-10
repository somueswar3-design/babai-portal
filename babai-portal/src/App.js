import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppShell } from './components/layout';
import LoginPage from './pages/shared/Login';
import AdminDashboard from './pages/admin/Dashboard';
import { OrdersPage, BookingsPage, CategoriesPage, ProductsPage } from './pages/admin/OrdersBookingsCategories';
import { ServicesPage, VendorsPage, UsersPage, DeliveryBoysPage, ServicePersonsPage } from './pages/admin/PeoplePages';
import { OffersPage, PromoCodesPage, VendorPlansPage, PincodesPage, TranslationsPage, SettingsPage, AuditLogsPage, AdminUsersPage } from './pages/admin/SystemPages';
import { VendorDashboard, VendorOrders, VendorProducts, VendorOffers, VendorDeliveryBoys, VendorTeam, VendorPayouts, VendorSubscription, VendorProfile, VendorBank } from './pages/vendor/VendorPages';

function ProtectedRoute({ children, allowedRole }) {
  const { isAuth, role } = useAuth();
  if (!isAuth) return <Navigate to="/login" replace />;
  if (allowedRole && role !== allowedRole) return <Navigate to={role === 'vendor' ? '/vendor/dashboard' : '/admin/dashboard'} replace />;
  return <AppShell>{children}</AppShell>;
}

function RootRedirect() {
  const { isAuth, role } = useAuth();
  if (!isAuth) return <Navigate to="/login" replace />;
  return <Navigate to={role === 'vendor' ? '/vendor/dashboard' : '/admin/dashboard'} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="/admin/dashboard"       element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/orders"          element={<ProtectedRoute allowedRole="admin"><OrdersPage /></ProtectedRoute>} />
      <Route path="/admin/bookings"        element={<ProtectedRoute allowedRole="admin"><BookingsPage /></ProtectedRoute>} />
      <Route path="/admin/categories"      element={<ProtectedRoute allowedRole="admin"><CategoriesPage /></ProtectedRoute>} />
      <Route path="/admin/products"        element={<ProtectedRoute allowedRole="admin"><ProductsPage /></ProtectedRoute>} />
      <Route path="/admin/services"        element={<ProtectedRoute allowedRole="admin"><ServicesPage /></ProtectedRoute>} />
      <Route path="/admin/service-packs"   element={<ProtectedRoute allowedRole="admin"><ServicesPage /></ProtectedRoute>} />
      <Route path="/admin/vendors"         element={<ProtectedRoute allowedRole="admin"><VendorsPage /></ProtectedRoute>} />
      <Route path="/admin/users"           element={<ProtectedRoute allowedRole="admin"><UsersPage /></ProtectedRoute>} />
      <Route path="/admin/delivery-boys"   element={<ProtectedRoute allowedRole="admin"><DeliveryBoysPage /></ProtectedRoute>} />
      <Route path="/admin/service-persons" element={<ProtectedRoute allowedRole="admin"><ServicePersonsPage /></ProtectedRoute>} />
      <Route path="/admin/offers"          element={<ProtectedRoute allowedRole="admin"><OffersPage /></ProtectedRoute>} />
      <Route path="/admin/promo-codes"     element={<ProtectedRoute allowedRole="admin"><PromoCodesPage /></ProtectedRoute>} />
      <Route path="/admin/vendor-plans"    element={<ProtectedRoute allowedRole="admin"><VendorPlansPage /></ProtectedRoute>} />
      <Route path="/admin/pincodes"        element={<ProtectedRoute allowedRole="admin"><PincodesPage /></ProtectedRoute>} />
      <Route path="/admin/translations"    element={<ProtectedRoute allowedRole="admin"><TranslationsPage /></ProtectedRoute>} />
      <Route path="/admin/audit-logs"      element={<ProtectedRoute allowedRole="admin"><AuditLogsPage /></ProtectedRoute>} />
      <Route path="/admin/admin-users"     element={<ProtectedRoute allowedRole="admin"><AdminUsersPage /></ProtectedRoute>} />
      <Route path="/admin/settings"        element={<ProtectedRoute allowedRole="admin"><SettingsPage /></ProtectedRoute>} />
      <Route path="/vendor/dashboard"      element={<ProtectedRoute allowedRole="vendor"><VendorDashboard /></ProtectedRoute>} />
      <Route path="/vendor/orders"         element={<ProtectedRoute allowedRole="vendor"><VendorOrders /></ProtectedRoute>} />
      <Route path="/vendor/products"       element={<ProtectedRoute allowedRole="vendor"><VendorProducts /></ProtectedRoute>} />
      <Route path="/vendor/offers"         element={<ProtectedRoute allowedRole="vendor"><VendorOffers /></ProtectedRoute>} />
      <Route path="/vendor/delivery-boys"  element={<ProtectedRoute allowedRole="vendor"><VendorDeliveryBoys /></ProtectedRoute>} />
      <Route path="/vendor/team"           element={<ProtectedRoute allowedRole="vendor"><VendorTeam /></ProtectedRoute>} />
      <Route path="/vendor/payouts"        element={<ProtectedRoute allowedRole="vendor"><VendorPayouts /></ProtectedRoute>} />
      <Route path="/vendor/subscription"   element={<ProtectedRoute allowedRole="vendor"><VendorSubscription /></ProtectedRoute>} />
      <Route path="/vendor/profile"        element={<ProtectedRoute allowedRole="vendor"><VendorProfile /></ProtectedRoute>} />
      <Route path="/vendor/bank"           element={<ProtectedRoute allowedRole="vendor"><VendorBank /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
