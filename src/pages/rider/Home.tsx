import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MapPin, Menu, Star, Clock, Home as HomeIcon, Briefcase } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';

const pulseIcon = L.divIcon({
  className: 'clear-background',
  html: `<div class="relative w-12 h-12 -mt-6 -ml-6">
           <div class="absolute inset-0 bg-black/10 rounded-full animate-ping"></div>
           <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border-2 border-white shadow-sm"></div>
         </div>`,
  iconSize: [48, 48],
  iconAnchor: [24, 24]
});

const carIcon = (rotation: string) => L.divIcon({
  className: 'clear-background',
  html: `<div style="transform: rotate(${rotation}deg); width: 32px; height: 32px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
           <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <rect x="5" y="2" width="14" height="20" rx="3" fill="white" stroke="#e2e8f0" stroke-width="1"/>
             <rect x="6.5" y="5" width="11" height="4" rx="1" fill="#0f172a"/>
             <rect x="6.5" y="15" width="11" height="4" rx="1" fill="#94a3b8" opacity="0.8"/>
           </svg>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full relative bg-slate-50 overflow-hidden flex flex-col font-sans">
      {/* Immersive Map Background */}
      <div className="absolute inset-0 z-0 bg-slate-100">
        <MapContainer
          center={[37.7749, -122.4194]} // SF Center
          zoom={14}
          zoomControl={false}
          attributionControl={false}
          style={{ width: '100%', height: '100%' }}
        >
           <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
           {/* Current Location Ping */}
           <Marker position={[37.7749, -122.4194]} icon={pulseIcon} />

           {/* Nearby Cars */}
           <Marker position={[37.779, -122.42]} icon={carIcon('45')} />
           <Marker position={[37.771, -122.415]} icon={carIcon('-20')} />
           <Marker position={[37.776, -122.412]} icon={carIcon('110')} />
        </MapContainer>
      </div>

      {/* Top Header */}
      <div className="pt-12 px-6 pb-4 flex items-center justify-between z-10 pointer-events-auto">
        <button className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-50 transition-colors shadow-sm">
          <Menu className="w-6 h-6" />
        </button>
        <div className="bg-white border border-slate-200 rounded-full px-4 py-2 flex items-center shadow-sm">
          <Star className="w-4 h-4 text-slate-900 mr-2 fill-slate-900" />
          <span className="text-sm font-semibold text-slate-900">4.92</span>
        </div>
      </div>

      {/* Bottom Sheet UI */}
      <div className="flex-1 flex flex-col justify-end z-10 pb-4 px-4 pointer-events-none">
        <motion.div
           initial={{ opacity: 0, y: 100 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ type: "spring", stiffness: 300, damping: 30 }}
           className="w-full bg-white border border-slate-200 rounded-t-3xl rounded-b-3xl p-6 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] pointer-events-auto"
        >
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6" />

          <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Where to?</h2>

          <button
            onClick={() => navigate('/rider/search')}
            className="w-full bg-slate-100 hover:bg-slate-200 transition-colors rounded-2xl p-4 flex items-center text-left mb-6 group"
          >
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Search className="w-5 h-5 text-slate-500 group-hover:text-white" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-900 text-lg">Search destination</div>
            </div>
          </button>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <QuickAction icon={HomeIcon} label="Home" navigate={() => navigate('/rider/search')} />
            <QuickAction icon={Briefcase} label="Work" navigate={() => navigate('/rider/search')} />
          </div>

          {/* Recent Places */}
          <div className="space-y-1">
            <PlaceItem icon={Clock} title="San Francisco Airport" subtitle="SFO, Terminal 2" navigate={() => navigate('/rider/search')} />
            <PlaceItem icon={MapPin} title="Ferry Building" subtitle="1 Ferry Building, SF" navigate={() => navigate('/rider/search')} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}


function QuickAction({ icon: Icon, label, navigate }: any) {
  return (
    <button onClick={navigate} className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl p-4 flex items-center transition-colors shadow-sm">
       <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-3 text-slate-700">
         <Icon className="w-4 h-4" />
       </div>
       <span className="font-semibold text-slate-900">{label}</span>
    </button>
  );
}

function PlaceItem({ icon: Icon, title, subtitle, navigate }: any) {
  return (
    <button onClick={navigate} className="w-full flex items-center p-3 hover:bg-slate-50 rounded-2xl cursor-pointer transition-colors group">
      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-4 text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 text-left">
        <div className="font-semibold text-slate-900">{title}</div>
        <div className="text-sm text-slate-500">{subtitle}</div>
      </div>
    </button>
  );
}
