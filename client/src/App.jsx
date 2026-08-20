import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';

import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { Customers } from './pages/Customers';
import { Leads } from './pages/Leads';
import { Pipeline } from './pages/Pipeline';
import { Employees } from './pages/Employees';
import { Products, Invoices, Tickets } from './pages/BusinessPages';
import { NotificationsCenter } from './pages/NotificationsCenter';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/products" element={<Products />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/notifications" element={<NotificationsCenter />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </Provider>
  );
}
