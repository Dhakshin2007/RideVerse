import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';

export default function AdminApp() {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-50">
        <Routes>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
    </div>
  );
}
