import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, MessageCircle, Phone, Navigation, X, Star, MapPin as MapPinIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import { socket } from '../../lib/socket';

const pulseIcon = L.divIcon({
  className: 'clear-background',
  html: `<div class="relative w-24 h-24 -mt-12 -ml-12">
           <div class="w-24 h-24 bg-slate-900 rounded-full animate-ping opacity-10 absolute -inset-0"></div>
           <div class="w-24 h-24 rounded-full border border-slate-900/20 flex items-center justify-center backdrop-blur-md">
              <div class="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
           </div>
         </div>`,
  iconSize: [96, 96],
  iconAnchor: [48, 48]
});

const carIcon = L.divIcon({
  className: 'clear-background',
  html: `<div style="width: 32px; height: 32px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
           <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <rect x="5" y="2" width="14" height="20" rx="3" fill="white" stroke="#e2e8f0" stroke-width="1"/>
             <rect x="6.5" y="5" width="11" height="4" rx="1" fill="#0f172a"/>
             <rect x="6.5" y="15" width="11" height="4" rx="1" fill="#94a3b8" opacity="0.8"/>
           </svg>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const routePositions: [number, number][] = [
  [37.795, -122.393], // Ferry Building
  [37.785, -122.398],
  [37.771, -122.401],
  [37.761, -122.401]  // SF General Hospital area
];

export default function Tracking() {
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState<'finding' | 'arriving' | 'arrived' | 'trip'>('finding');
  const [rideData, setRideData] = useState<any>(location.state?.rideData);

  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    const handleRideUpdate = (ride: any) => {
       setRideData(ride);
       if (ride.status === 'arriving') setStatus('arriving');
       if (ride.status === 'arrived') setStatus('arrived');
       if (ride.status === 'driving') setStatus('trip');
       if (ride.status === 'completed') {
           navigate('/rider/payment');
       }
    };

    socket.on('ride_status_update', handleRideUpdate);

    return () => {
       socket.off('ride_status_update', handleRideUpdate);
    };
  }, [navigate]);

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
      {/* Dynamic Full Screen Map */}
      <div className="absolute inset-0 z-0 bg-slate-100">
        {status === 'finding' ? (
           <MapContainer
             center={[37.795, -122.393]}
             zoom={15}
             zoomControl={false}
             attributionControl={false}
             style={{ width: '100%', height: '100%' }}
           >
             <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
             <Marker position={[37.795, -122.393]} icon={pulseIcon} />
           </MapContainer>
        ) : (
           <MapContainer
             bounds={routePositions}
             zoomControl={false}
             attributionControl={false}
             style={{ width: '100%', height: '100%' }}
           >
              <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
              <Polyline positions={routePositions} color="#0f172a" weight={4} opacity={0.8} />
              
              {/* Note: In a real app we'd animate the Marker along the path */}
              <Marker 
                position={(status === 'arriving' || status === 'arrived') ? routePositions[0] : routePositions[routePositions.length - 1]} 
                icon={carIcon} 
              />
           </MapContainer>
        )}
      </div>

      {/* Close button + safety */}
      <div className="absolute top-12 left-4 right-4 z-20 flex justify-between pointer-events-none">
        {status === 'finding' && (
            <button onClick={() => navigate('/rider/booking')} className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 shadow-sm pointer-events-auto hover:bg-slate-50 transition-colors">
              <X className="w-5 h-5" />
            </button>
        )}
        <div className="flex-1" />
        <button className="h-10 px-4 bg-rose-600 rounded-full flex items-center justify-center text-white shadow-md pointer-events-auto shadow-rose-500/20 active:scale-95 transition-transform font-bold text-sm">
           <ShieldAlert className="w-4 h-4 mr-2" /> SOS
        </button>
      </div>

      {/* Bottom Info Sheet */}
      <motion.div
        key="sheet"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.08)] z-30 border-t border-slate-100"
      >
        <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto my-3" />

        <div className="p-6 pt-2">
          <AnimatePresence mode="wait">
            {status === 'finding' && (
              <motion.div
                key="finding"
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="text-center py-6"
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Connecting...</h2>
                <p className="text-slate-600 font-medium bg-slate-50 inline-block px-4 py-2 rounded-full border border-slate-200">Asking nearby top drivers</p>
              </motion.div>
            )}

            {status !== 'finding' && (
              <motion.div key="driver" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">
                      {status === 'arriving' ? '3 min' : status === 'arrived' ? 'Arrived!' : 'Driving'}
                    </h2>
                    <p className="text-slate-500 font-medium">
                      {status === 'arriving' ? 'Michael is on the way' : status === 'arrived' ? 'Meet at pickup point' : 'Heading to destination'}
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center min-w-[100px] shadow-sm">
                     <div className="text-xs text-slate-500 mb-1 font-semibold uppercase">Toyota Prius</div>
                     <div className="font-mono text-xl font-bold text-slate-900 tracking-widest leading-none">WYZ89</div>
                  </div>
                </div>

                <div className="bg-white shadow-[0_2px_15px_rgba(0,0,0,0.05)] rounded-2xl p-4 border border-slate-100 mb-6 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="relative">
                      <img src="https://i.pravatar.cc/150?u=a0425" alt="Driver" className="w-14 h-14 rounded-full border border-slate-200 object-cover" />
                      <div className="absolute -bottom-1 -right-1 bg-slate-900 text-white p-1 rounded-full border-2 border-white text-xs font-bold w-6 h-6 flex justify-center items-center">
                        4.9
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-slate-900 font-bold text-xl mb-0.5">Michael</h3>
                      <div className="flex items-center text-sm font-medium text-slate-500">
                         3,420 trips • EN, ES
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="w-12 h-12 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-900 transition-colors active:scale-95">
                      <MessageCircle className="w-5 h-5 fill-current" />
                    </button>
                    <button className="w-12 h-12 bg-slate-900 hover:bg-slate-800 rounded-full flex items-center justify-center text-white transition-colors active:scale-95 shadow-md">
                      <Phone className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                </div>

                <button onClick={() => navigate('/rider/payment')} className="w-full bg-slate-50 border border-slate-200 text-slate-900 hover:bg-slate-100 rounded-2xl py-4 font-bold transition-colors">
                  Trip Details
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
