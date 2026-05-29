import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Wallet, Navigation, MapPin as MapPinIcon, Power, X, ShieldAlert, Zap, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import { socket, connectSocket, disconnectSocket } from '../../lib/socket';

const pulseIcon = L.divIcon({
  className: 'clear-background',
  html: `<div class="relative w-32 h-32 -mt-16 -ml-16">
           <div class="w-32 h-32 bg-slate-900/10 rounded-full animate-ping absolute inset-0"></div>
           <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rounded-full border-2 border-white shadow-[0_2px_4px_rgba(0,0,0,0.2)]"></div>
         </div>`,
  iconSize: [128, 128],
  iconAnchor: [64, 64]
});

const carIcon = L.divIcon({
  className: 'clear-background',
  html: `<div style="transform: rotate(45deg); width: 32px; height: 32px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
           <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <rect x="5" y="2" width="14" height="20" rx="3" fill="white" stroke="#e2e8f0" stroke-width="1"/>
             <rect x="6.5" y="5" width="11" height="4" rx="1" fill="#0f172a" opacity="0.8"/>
             <rect x="6.5" y="15" width="11" height="4" rx="1" fill="#94a3b8" opacity="0.6"/>
           </svg>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const routePositions: [number, number][] = [
  [37.7749, -122.4194], // SF
  [37.695, -122.401],
  [37.6191, -122.3816]  // SFO
];

export default function DriverDashboard() {
  const navigate = useNavigate();
  const [online, setOnline] = useState(false);
  const [requestPopup, setRequestPopup] = useState(false);
  const [inTrip, setInTrip] = useState(false);
  const [currentRide, setCurrentRide] = useState<any>(null);

  useEffect(() => {
    if (online) {
       connectSocket();
       socket.emit('driver_online');
       
       socket.on('ride_requested', (ride) => {
         if (!inTrip && !requestPopup) {
           setCurrentRide(ride);
           setRequestPopup(true);
         }
       });

       socket.on('ride_taken', (rideId) => {
         if (currentRide && currentRide.id === rideId && !inTrip) {
           setRequestPopup(false);
           setCurrentRide(null);
         }
       });

       socket.on('ride_accepted_confirm', (ride) => {
           setCurrentRide(ride);
           setRequestPopup(false);
           setInTrip(true);
       });
       
    } else {
       socket.emit('driver_offline');
       disconnectSocket();
    }

    return () => {
       socket.off('ride_requested');
       socket.off('ride_taken');
       socket.off('ride_accepted_confirm');
    }
  }, [online, inTrip, requestPopup, currentRide]);

  const acceptRide = () => {
    if (currentRide) {
       socket.emit('accept_ride', currentRide.id);
    }
  };

  const declineRide = () => {
    setRequestPopup(false);
    setCurrentRide(null);
  };

  const updateRideStatus = (status: string) => {
    if (currentRide) {
       socket.emit('update_ride_status', { rideId: currentRide.id, status });
       setCurrentRide({...currentRide, status});
    }
  }

  const completeTrip = () => {
    updateRideStatus('completed');
    setInTrip(false);
    setCurrentRide(null);
  }

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
       {/* Map BG */}
       <div className={cn(
         "absolute inset-0 z-0 bg-slate-100 transition-all duration-1000",
         !online && "opacity-50 grayscale"
       )}>
         <MapContainer
           center={[37.7749, -122.4194]}
           zoom={11}
           zoomControl={false}
           attributionControl={false}
           style={{ width: '100%', height: '100%' }}
         >
           <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
           {inTrip && (
             <Polyline positions={routePositions} color="#0f172a" weight={4} opacity={0.8} />
           )}
           {online && !inTrip && (
              <Marker position={[37.7749, -122.4194]} icon={pulseIcon} />
           )}
           {/* Car icon for current location */}
           {inTrip && (
              <Marker position={[37.7749, -122.4194]} icon={carIcon} />
           )}
         </MapContainer>
       </div>

      {/* Header Info */}
      <div className="absolute top-0 left-0 w-full pt-12 px-4 z-20 flex justify-between items-start pointer-events-none">
        <button onClick={() => navigate('/')} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 border border-slate-200 shadow-sm pointer-events-auto hover:bg-slate-50 transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <div className="bg-white border border-slate-200 rounded-full px-5 py-2.5 flex items-center shadow-sm pointer-events-auto cursor-pointer">
          <Wallet className="w-5 h-5 text-emerald-600 mr-2" />
          <span className="font-bold text-slate-900 tracking-wide">$142.50</span>
        </div>
      </div>

      {/* Go Online Button / Trip Status */}
      <div className="absolute bottom-8 left-0 w-full px-6 z-20 flex justify-center pb-safe">
        {!inTrip ? (
           <button 
             onClick={() => setOnline(!online)}
             className={cn(
               "w-full rounded-[20px] py-4 text-xl font-bold flex items-center justify-center transition-all bg-white border-2 shadow-lg relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2",
               online ? "text-slate-900 border-slate-900" : "text-emerald-700 border-emerald-500 hover:bg-emerald-50"
             )}
           >
             <Power className="w-6 h-6 mr-3" />
             {online ? 'GO OFFLINE' : 'GO ONLINE'}
           </button>
        ) : (
           <div className="w-full bg-white border border-slate-200 rounded-[2rem] p-6 shadow-xl">
               <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                 <div>
                    <div className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">
                      {currentRide?.status === 'arriving' ? 'Heading to pickup' : currentRide?.status === 'arrived' ? 'Waiting for rider' : 'Heading to destination'}
                    </div>
                    <div className="text-2xl font-bold text-slate-900">
                      {currentRide?.time || '12 min'} <span className="text-slate-400 text-lg">· {currentRide?.distance || '4.2 mi'}</span>
                    </div>
                 </div>
                 <button className="w-12 h-12 bg-rose-50 hover:bg-rose-100 border border-rose-100 rounded-full flex items-center justify-center text-rose-600 transition-colors">
                    <ShieldAlert className="w-6 h-6" />
                 </button>
              </div>

              <div className="flex bg-slate-50 border border-slate-200 rounded-2xl p-4 gap-4 mb-6 relative overflow-hidden">
                 <Navigation className="w-6 h-6 text-slate-900 shrink-0" />
                 <div>
                    <div className="text-slate-900 font-medium">Follow the route on the map</div>
                    <div className="text-slate-500 text-sm mt-1">Please drive safely</div>
                 </div>
              </div>

              {currentRide?.status === 'arriving' ? (
                <button 
                  onClick={() => updateRideStatus('arrived')}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-[20px] py-4 font-bold text-lg shadow-md transition-all active:scale-[0.98] focus:outline-none"
                >
                  Confirm Arrival
                </button>
              ) : currentRide?.status === 'arrived' ? (
                <button 
                  onClick={() => updateRideStatus('driving')}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-[20px] py-4 font-bold text-lg shadow-md transition-all active:scale-[0.98] focus:outline-none"
                >
                  Start Trip
                </button>
              ) : (
                <button 
                  onClick={completeTrip}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-[20px] py-4 font-bold text-lg shadow-md transition-all active:scale-[0.98] focus:outline-none"
                >
                  Slide to Complete Trip
                </button>
              )}
           </div>
        )}
      </div>

      {/* Ride Request Popup Overlay */}
      <AnimatePresence>
        {requestPopup && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="absolute inset-0 z-50 p-4 pb-safe flex flex-col justify-end bg-slate-900/40 backdrop-blur-sm"
          >
            <div className="bg-white border border-slate-200 shadow-2xl rounded-[32px] overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-900" />
              
              <button onClick={declineRide} className="absolute top-4 right-4 w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors">
                 <X className="w-5 h-5" />
              </button>

              <div className="p-6">
                <div className="inline-flex items-center text-slate-700 bg-slate-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
                  <Zap className="w-3 h-3 mr-1" /> New Request
                </div>

                <div className="flex justify-between items-end mb-6">
                   <div>
                      <div className="text-slate-500 text-sm font-medium">Estimated Earnings</div>
                      <div className="text-4xl font-black text-slate-900">{currentRide?.price || "$10.30"}</div>
                   </div>
                   <div className="text-right">
                      <div className="text-slate-500 text-sm font-medium">Time / Distance</div>
                      <div className="text-xl font-bold text-slate-900">{currentRide?.time || "12 min"} <span className="text-slate-400">· {currentRide?.distance || "3 mi"}</span></div>
                   </div>
                </div>

                <div className="space-y-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-start">
                    <div className="mt-1 w-6 h-6 flex items-center justify-center bg-slate-900/5 text-slate-700 rounded-full mr-3 border border-slate-900/10">
                      <User className="w-3 h-3" />
                    </div>
                    <div>
                      <div className="text-slate-900 font-medium whitespace-pre-wrap">123 Placeholder St{"\n"}San Francisco, CA</div>
                      <div className="text-slate-500 text-xs mt-1">2 min pickup</div>
                    </div>
                  </div>
                  <div className="h-px bg-slate-200" />
                  <div className="flex items-start">
                    <div className="mt-1 w-6 h-6 flex items-center justify-center bg-slate-900/5 text-slate-700 rounded-full mr-3 border border-slate-900/10">
                      <MapPinIcon className="w-3 h-3" />
                    </div>
                    <div>
                      <div className="text-slate-900 font-medium">SFO Airport</div>
                      <div className="text-emerald-600 text-xs mt-1">Surge area +$2.00</div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                   <button 
                     onClick={declineRide} 
                     className="flex-1 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl py-4 font-bold text-lg transition-colors border border-slate-200"
                   >
                     Decline
                   </button>
                   <button 
                     onClick={acceptRide} 
                     className="flex-[2] bg-slate-900 hover:bg-slate-800 text-white rounded-2xl py-4 font-bold text-lg shadow-md transition-all active:scale-[0.98] outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                   >
                     Tap to Accept
                   </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
