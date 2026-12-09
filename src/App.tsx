import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Admin Layout
import AppLayout from './components/layout/AppLayout';

// Shop Layout
import ShopLayout from './pages/Shop/ShopLayout';

// Admin Pages
import LoginPage from './pages/Login/LoginPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import RetailPage from './pages/Retail/RetailPage';
import OnlineOrdersPage from './pages/OnlineOrders/OnlineOrdersPage';
import POSPage from './pages/POS/POSPage';
import ProductsPage from './pages/Products/ProductsPage';
import InventoryPage from './pages/Inventory/InventoryPage';
import PurchasesPage from './pages/Purchases/PurchasesPage';
import SuppliersPage from './pages/Suppliers/SuppliersPage';
import CustomersPage from './pages/Customers/CustomersPage';
import OCRPage from './pages/OCR/OCRPage';
import AIAdvisorPage from './pages/AIAdvisor/AIAdvisorPage';
import FinancePage from './pages/Finance/FinancePage';
import ReportsPage from './pages/Reports/ReportsPage';
import NotificationsPage from './pages/Notifications/NotificationsPage';
import SettingsPage from './pages/Settings/SettingsPage';

// Admin Online Store Modules
import AdminOnlineOrdersPage from './pages/AdminOrders/AdminOnlineOrdersPage';
import AdminOrderDetailPage from './pages/AdminOrders/AdminOrderDetailPage';
import AdminOnlineSalesPage from './pages/AdminOrders/AdminOnlineSalesPage';

// Customer Store Pages
import HomePage from './pages/Shop/HomePage';
import ProductCataloguePage from './pages/Shop/ProductCataloguePage';
import ProductDetailPage from './pages/Shop/ProductDetailPage';
import CartPage from './pages/Shop/CartPage';
import CustomerAuthPage from './pages/Shop/CustomerAuthPage';
import CheckoutPage from './pages/Shop/CheckoutPage';
import MyOrdersPage from './pages/Shop/MyOrdersPage';
import CustomerProfilePage from './pages/Shop/CustomerProfilePage';

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: "'Poppins', sans-serif",
            fontSize: 13.5,
            borderRadius: 10,
            boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
          },
        }}
      />
      <Routes>
        {/* ── Root redirect ──────────────────────────────── */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* ── Admin login ────────────────────────────────── */}
        <Route path="/login" element={<LoginPage />} />

        {/* ── Admin Dashboard (existing + new modules) ───── */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard"            element={<DashboardPage />} />
          <Route path="/retail"               element={<RetailPage />} />
          <Route path="/orders"               element={<OnlineOrdersPage />} />
          <Route path="/pos"                  element={<POSPage />} />
          <Route path="/products"             element={<ProductsPage />} />
          <Route path="/inventory"            element={<InventoryPage />} />
          <Route path="/purchases"            element={<PurchasesPage />} />
          <Route path="/suppliers"            element={<SuppliersPage />} />
          <Route path="/customers"            element={<CustomersPage />} />
          <Route path="/ocr"                  element={<OCRPage />} />
          <Route path="/ai-advisor"           element={<AIAdvisorPage />} />
          <Route path="/finance"              element={<FinancePage />} />
          <Route path="/reports"              element={<ReportsPage />} />
          <Route path="/notifications"        element={<NotificationsPage />} />
          <Route path="/settings"             element={<SettingsPage />} />
          {/* ── NEW: Admin Online Store Modules ── */}
          <Route path="/admin/online-orders"       element={<AdminOnlineOrdersPage />} />
          <Route path="/admin/online-orders/:id"   element={<AdminOrderDetailPage />} />
          <Route path="/admin/online-sales"        element={<AdminOnlineSalesPage />} />
        </Route>

        {/* ── Customer Online Store ──────────────────────── */}
        <Route path="/shop" element={<ShopLayout />}>
          <Route index                   element={<HomePage />} />
          <Route path="products"         element={<ProductCataloguePage />} />
          <Route path="product/:id"      element={<ProductDetailPage />} />
          <Route path="cart"             element={<CartPage />} />
          <Route path="login"            element={<CustomerAuthPage />} />
          <Route path="register"         element={<CustomerAuthPage />} />
          <Route path="checkout"         element={<CheckoutPage />} />
          <Route path="my-orders"        element={<MyOrdersPage />} />
          <Route path="profile"          element={<CustomerProfilePage />} />
        </Route>

        {/* ── Catch-all ──────────────────────────────────── */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
