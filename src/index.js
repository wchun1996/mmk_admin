import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import './i18n';
import ScrollToTop from './ScrollToTop';
import RequireAuth from './RequireAuth';
import AdminLogin from './AdminLogin';
import AdminPortal from './AdminPortal';
import AddEditProducts from './AddEditProducts';
import ManageOrders from './ManageOrders';
import ManageProducts from './ManageProducts';
import ManageTestimonials from './ManageTestimonials';
import ManageBrands from './ManageBrands';
import ManageShippingFees from './ManageShippingFees';
import OrderDetails from './OrderDetails';
import Invoice from './Invoice';

const protect = (element) => <RequireAuth>{element}</RequireAuth>;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/" replace />} />
        <Route path="/admin-portal" element={protect(<AdminPortal />)} />
        <Route path="/admin-portal/products" element={protect(<ManageProducts />)} />
        <Route path="/admin-portal/testimonials" element={protect(<ManageTestimonials />)} />
        <Route path="/admin-portal/brands" element={protect(<ManageBrands />)} />
        <Route path="/admin-portal/add" element={protect(<AddEditProducts />)} />
        <Route path="/admin-portal/edit/:id" element={protect(<AddEditProducts />)} />
        <Route path="/admin-portal/orders" element={protect(<ManageOrders />)} />
        <Route path="/admin-portal/shipping-fees" element={protect(<ManageShippingFees />)} />
        <Route path="/order/:orderId" element={protect(<OrderDetails />)} />
        <Route path="/invoice/:orderId" element={protect(<Invoice />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
