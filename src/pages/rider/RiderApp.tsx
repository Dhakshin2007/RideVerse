import { Routes, Route, Navigate } from 'react-router-dom';
import Splash from './Splash';
import Login from './Login';
import Home from './Home';
import Search from './Search';
import Booking from './Booking';
import Tracking from './Tracking';
import Payment from './Payment';

export default function RiderApp() {
  return (
    <div className="flex justify-center bg-slate-50 min-h-screen">
      {/* Mobile Frame Simulation (for desktop viewing) */}
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl overflow-hidden border-x border-slate-200">
        <Routes>
          <Route path="splash" element={<Splash />} />
          <Route path="login" element={<Login />} />
          <Route path="home" element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="booking" element={<Booking />} />
          <Route path="tracking" element={<Tracking />} />
          <Route path="payment" element={<Payment />} />
          <Route path="*" element={<Navigate to="splash" replace />} />
        </Routes>
      </div>
    </div>
  );
}
