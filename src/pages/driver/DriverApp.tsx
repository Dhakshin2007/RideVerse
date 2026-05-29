import { Routes, Route, Navigate } from 'react-router-dom';
import DriverDashboard from './DriverDashboard';

export default function DriverApp() {
  return (
    <div className="flex justify-center bg-slate-50 min-h-screen">
      {/* Mobile Frame Simulation (for desktop viewing) */}
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl overflow-hidden border-x border-slate-200">
        <Routes>
          <Route path="dashboard" element={<DriverDashboard />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </div>
    </div>
  );
}
