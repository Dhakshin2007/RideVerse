/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelector from './pages/RoleSelector';
import RiderApp from './pages/rider/RiderApp';
import DriverApp from './pages/driver/DriverApp';
import AdminApp from './pages/admin/AdminApp';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-100 antialiased">
        <Routes>
          <Route path="/" element={<RoleSelector />} />
          <Route path="/rider/*" element={<RiderApp />} />
          <Route path="/driver/*" element={<DriverApp />} />
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
