import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Car } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/rider/login');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100 rounded-full blur-[80px]" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        <div className="h-20 w-20 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-slate-200">
          <Car className="text-white w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-2">
          Ride<span className="text-indigo-600">Verse</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium tracking-wide uppercase">
          Smarter Rides. Fair Prices.
        </p>
      </motion.div>
    </div>
  );
}
