import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { Activity, Users, Car, ShieldAlert, ArrowLeft, TrendingUp, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { socket, connectSocket, disconnectSocket } from '../../lib/socket';

const activeDriverIcon = L.divIcon({
  className: 'clear-background',
  html: `<div class="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

const activeRiderIcon = L.divIcon({
  className: 'clear-background',
  html: `<div class="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] animate-pulse"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeDriverCount, setActiveDriverCount] = useState(0);

  useEffect(() => {
    connectSocket();
    
    socket.on('active_drivers_count', (count) => {
        setActiveDriverCount(count);
    });

    return () => {
        socket.off('active_drivers_count');
    }
  }, []);

  const revenueData = [
    { name: 'Mon', uv: 4000 },
    { name: 'Tue', uv: 3000 },
    { name: 'Wed', uv: 2000 },
    { name: 'Thu', uv: 2780 },
    { name: 'Fri', uv: 1890 },
    { name: 'Sat', uv: 2390 },
    { name: 'Sun', uv: 3490 },
  ];

  const rideData = [
    { time: '08:00', rides: 120 },
    { time: '10:00', rides: 85 },
    { time: '12:00', rides: 150 },
    { time: '14:00', rides: 90 },
    { time: '16:00', rides: 180 },
    { time: '18:00', rides: 250 },
    { time: '20:00', rides: 140 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-slate-200">
          <div className="flex items-center mb-4 md:mb-0">
             <button 
                onClick={() => navigate('/')} 
                 className="w-10 h-10 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 mr-4 transition-colors shadow-sm"
                >
                <ArrowLeft className="w-5 h-5" />
             </button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center">
                Admin <span className="text-indigo-600 ml-2">Console</span>
              </h1>
              <p className="text-slate-500 font-medium">Live platform metrics & monitoring.</p>
            </div>
          </div>
          <div className="flex space-x-4">
             <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl flex items-center text-sm font-bold shadow-sm">
               <Activity className="w-4 h-4 mr-2 animate-pulse" /> Platform Healthy
             </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Revenue (Today)" value="$42,890" icon={TrendingUp} trend="+12.5%" color="indigo" />
          <StatCard title="Active Drivers" value={activeDriverCount.toString() || "0"} icon={Car} trend="+2.4%" color="emerald" />
          <StatCard title="Active Riders" value="5,892" icon={Users} trend="+8.1%" color="blue" />
          <StatCard title="Open Disputes" value="14" icon={ShieldAlert} trend="-3.2%" color="rose" bgAlert />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Revenue Overview</h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="uv" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </motion.div>
           
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Live Ride Requests</h2>
              <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={rideData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="rides" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#fff', stroke: '#10b981' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
           </motion.div>
        </div>

        {/* Live Map / Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-3xl relative overflow-hidden h-96 shadow-sm">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 blur-[80px] rounded-full pointer-events-none" />
              <h2 className="text-xl font-bold text-slate-900 mb-6 relative z-10">Fleet Map (Live)</h2>
              <div className="absolute inset-x-6 bottom-6 top-20 bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
                 <MapContainer
                   center={[37.7749, -122.4194]}
                   zoom={12}
                   zoomControl={false}
                   attributionControl={false}
                   style={{ width: '100%', height: '100%' }}
                 >
                   <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
                   <Marker position={[37.7749, -122.4194]} icon={activeDriverIcon} />
                   <Marker position={[37.761, -122.401]} icon={activeRiderIcon} />
                   <Marker position={[37.795, -122.393]} icon={activeDriverIcon} />
                   <Marker position={[37.804, -122.408]} icon={activeDriverIcon} />
                 </MapContainer>
              </div>
           </motion.div>
           
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white border border-slate-200 p-6 rounded-3xl h-96 flex flex-col shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex justify-between items-center">
                 Safety Alerts
                 <span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-md font-bold">2 new</span>
              </h2>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                 <AlertItem title="Route Deviation" desc="Trip #8992 deviated > 1mi" time="2 min ago" isCritical />
                 <AlertItem title="Long Stop" desc="Trip #8915 stopped for 15+ min" time="14 min ago" />
                 <AlertItem title="User Dispute" desc="Fare adjustment requested" time="1 hr ago" />
                 <AlertItem title="System" desc="Surge pricing activated in Downtown" time="2 hrs ago" />
              </div>
           </motion.div>
        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, bgAlert }: any) {
  const colorStyles: any = {
    indigo: "text-indigo-600 bg-indigo-50 border-indigo-200",
    emerald: "text-emerald-600 bg-emerald-50 border-emerald-200",
    blue: "text-blue-600 bg-blue-50 border-blue-200",
    rose: "text-rose-600 bg-rose-50 border-rose-200",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "bg-white border border-slate-200 p-6 rounded-3xl relative overflow-hidden shadow-sm",
        bgAlert && "bg-rose-50 border-rose-100"
      )}
    >
      <div className={cn("inline-flex p-3 rounded-2xl mb-4 border", colorStyles[color])}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-slate-500 text-sm font-semibold mb-1">{title}</h3>
      <div className="flex items-baseline space-x-3">
        <span className="text-3xl font-black text-slate-900">{value}</span>
        <span className={cn(
           "text-sm font-bold",
           trend.startsWith('+') ? "text-emerald-600" : "text-rose-600"
        )}>
           {trend}
        </span>
      </div>
    </motion.div>
  );
}

function AlertItem({ title, desc, time, isCritical }: any) {
   return (
      <div className="flex bg-slate-50 p-4 rounded-xl border border-slate-200">
         <div className={cn(
            "mt-1 mr-4 shrink-0",
             isCritical ? "text-rose-500" : "text-slate-400"
         )}>
            {isCritical ? <AlertTriangle className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
         </div>
         <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
               <span className={cn("font-bold text-sm", isCritical ? "text-rose-700" : "text-slate-700")}>{title}</span>
               <span className="text-xs font-medium text-slate-500">{time}</span>
            </div>
            <div className="text-xs text-slate-500">{desc}</div>
         </div>
      </div>
   );
}
