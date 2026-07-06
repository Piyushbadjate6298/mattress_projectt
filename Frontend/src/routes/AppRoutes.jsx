import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Loader from '../components/common/Loader.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import PublicRoute from './PublicRoute.jsx';

const HomePage = lazy(() => import('../pages/HomePage.jsx'));
const ProductsPage = lazy(() => import('../pages/ProductsPage.jsx'));
const ProductDetailsPage = lazy(() => import('../pages/ProductDetailsPage.jsx'));
const FranchisePage = lazy(() => import('../pages/FranchisePage.jsx'));
const DealerPage = lazy(() => import('../pages/DealerPage.jsx'));
const DistributorPage = lazy(() => import('../pages/DistributorPage.jsx'));
const CartPage = lazy(() => import('../pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('../pages/CheckoutPage.jsx'));
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'));
const RegisterPage = lazy(() => import('../pages/RegisterPage.jsx'));
const ForgotPasswordPage = lazy(() => import('../pages/ForgotPasswordPage.jsx'));
const ContactPage = lazy(() => import('../pages/ContactPage.jsx'));
const CustomerDashboardPage = lazy(() => import('../pages/CustomerDashboardPage.jsx'));
const DashboardSubPage = lazy(() => import('../pages/DashboardSubPage.jsx'));
const AdminDashboardPage = lazy(() => import('../pages/AdminDashboardPage.jsx'));
const AdminManagementPage = lazy(() => import('../pages/AdminManagementPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader label="Loading Somnera" />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:slug" element={<ProductDetailsPage />} />
          <Route path="franchise" element={<FranchisePage />} />
          <Route path="dealer" element={<DealerPage />} />
          <Route path="distributor" element={<DistributorPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />

          <Route element={<PublicRoute restricted />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
            <Route path="dashboard" element={<CustomerDashboardPage />} />
            <Route path="dashboard/profile" element={<DashboardSubPage type="profile" />} />
            <Route path="dashboard/orders" element={<DashboardSubPage type="orders" />} />
            <Route path="dashboard/wishlist" element={<DashboardSubPage type="wishlist" />} />
            <Route path="dashboard/addresses" element={<DashboardSubPage type="addresses" />} />
            <Route path="dashboard/warranty" element={<DashboardSubPage type="warranty" />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="admin" element={<AdminDashboardPage />} />
            <Route path="admin/products" element={<AdminManagementPage type="products" />} />
            <Route path="admin/categories" element={<AdminManagementPage type="categories" />} />
            <Route path="admin/orders" element={<AdminManagementPage type="orders" />} />
            <Route path="admin/customers" element={<AdminManagementPage type="customers" />} />
            <Route path="admin/coupons" element={<AdminManagementPage type="coupons" />} />
            <Route path="admin/reviews" element={<AdminManagementPage type="reviews" />} />
            <Route path="admin/leads" element={<AdminManagementPage type="leads" />} />
            <Route path="admin/media" element={<AdminManagementPage type="media" />} />
            <Route path="admin/analytics" element={<AdminManagementPage type="analytics" />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
