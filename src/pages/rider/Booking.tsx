import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CreditCard, ShieldCheck, ChevronDown, Leaf, Info, Sparkles, Navigation } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import { socket, connectSocket } from '../../lib/socket';

const originMarker = L.divIcon({
  className: 'clear-background',
  html: `<div class="w-4 h-4 bg-slate-900 rounded-full border-4 border-white shadow-[0_0_10px_rgba(0,0,0,0.2)]"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8]
});

const destMarker = L.divIcon({
  className: 'clear-background',
  html: `<div class="w-5 h-5 bg-slate-900 rounded-sm border-2 border-white shadow-[0_0_10px_rgba(0,0,0,0.2)] flex items-center justify-center">
           <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
         </div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

export default function Booking() {
  const navigate = useNavigate();
  const [selectedRide, setSelectedRide] = useState('saver');
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);

  useEffect(() => {
    connectSocket();
    
    // Listen for ride request confirmation
    const handleRideRequestedConfirm = (ride: any) => {
      setIsRequesting(false);
      // Store the current rideId somewhere or just navigate, tracking will be based on socket ID
      navigate('/rider/tracking', { state: { rideId: ride.id, rideData: ride } });
    };

    socket.on("ride_requested_confirm", handleRideRequestedConfirm);

    return () => {
      socket.off("ride_requested_confirm", handleRideRequestedConfirm);
    }
  }, [navigate]);

  const requestRide = () => {
     setIsRequesting(true);
     const rideDetails = rides.find(r => r.id === selectedRide);
     socket.emit("request_ride", {
        price: rideDetails?.price,
        time: rideDetails?.time,
        origin: [37.795, -122.393],
        destination: [37.761, -122.401]
     });
  };

  const rides = [
    { id: 'saver', name: 'RideVerse Saver', time: '3 min', price: '$12.45', image: 'https://cdn-icons-png.flaticon.com/512/3202/3202926.png', features: 'Affordable, everyday rides' },
    { id: 'ev', name: 'Green EV', time: '5 min', price: '$13.20', image: 'https://cdn-icons-png.flaticon.com/512/3202/3202931.png', features: 'Zero emissions', tag: 'Popular', icon: Leaf },
    { id: 'premium', name: 'Premium', time: '4 min', price: '$22.50', image: 'https://cdn-icons-png.flaticon.com/512/3202/3202923.png', features: 'Top-rated drivers, newer cars', icon: Sparkles },
  ];

  const routePositions: [number, number][] = [
    [37.795, -122.393], // Ferry Building
    [37.785, -122.398],
    [37.771, -122.401],
    [37.761, -122.401]  // SF General Hospital area
  ];

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
      {/* Real Map Background */}
      <div className="absolute inset-x-0 top-0 h-[45%] z-0 bg-slate-100">
        <MapContainer
          bounds={routePositions}
          zoomControl={false}
          attributionControl={false}
          style={{ width: '100%', height: '100%' }}
        >
           <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
           <Polyline positions={routePositions} color="#0f172a" weight={4} opacity={0.8} />
           <Marker position={routePositions[0]} icon={originMarker} />
           <Marker position={routePositions[routePositions.length - 1]} icon={destMarker} />
        </MapContainer>
      </div>

      {/* Back Button */}
      <div className="absolute top-0 left-0 w-full pt-12 p-4 z-20 pointer-events-none">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 shadow-sm pointer-events-auto hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Booking Bottom Sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.08)] z-30 flex flex-col h-[65%]"
      >
        <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto my-3 shrink-0" />

        <div className="px-6 flex-1 overflow-y-auto no-scrollbar pb-32">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Choose a ride</h2>

          {/* Ride Options */}
          <div className="space-y-3 mb-6">
            {rides.map(ride => (
              <button
                key={ride.id}
                onClick={() => setSelectedRide(ride.id)}
                className={cn(
                  "w-full flex items-center p-4 rounded-2xl border-2 transition-all duration-200 relative text-left",
                  selectedRide === ride.id
                    ? "bg-slate-50 border-slate-900"
                    : "bg-white border-slate-200 hover:border-slate-300"
                )}
              >
                {ride.tag && (
                   <div className="absolute -top-3 left-6 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-full tracking-wide uppercase shadow-sm">
                     {ride.tag}
                   </div>
                )}
                <img src={ride.image} alt={ride.name} className="w-16 h-16 mr-4 object-contain mix-blend-multiply" />

                <div className="flex-1">
                  <div className="flex justify-between items-center mb-0.5">
                    <div className="font-semibold text-slate-900 text-lg flex items-center">
                      {ride.name}
                      {ride.icon && <ride.icon className="w-4 h-4 ml-2 text-slate-500" />}
                    </div>
                    <span className="font-bold text-xl text-slate-900">{ride.price}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-slate-500 text-sm font-medium">{ride.time} away</span>
                  </div>
                  <div className="text-slate-500 text-xs mt-1">{ride.features}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Ultra-Transparent Pricing Breakdown */}
          <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200">
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="w-full flex items-center justify-between p-4 focus:outline-none hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center font-medium text-slate-700">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mr-3" />
                Fair Price Guarantee
              </div>
              <motion.div animate={{ rotate: showBreakdown ? 180 : 0 }}>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {showBreakdown && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden bg-white"
                >
                  <div className="p-4 space-y-3 text-sm border-t border-slate-200">
                    <div className="flex justify-between text-slate-600">
                      <span>Base Fare</span>
                      <span className="text-slate-900 font-medium">$3.50</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Distance (4.2 mi)</span>
                      <span className="text-slate-900 font-medium">$6.80</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="flex items-center cursor-pointer hover:text-slate-900">
                         Platform Fee (Reinvested) <Info className="w-3 h-3 ml-1" />
                      </span>
                      <span className="text-slate-900 font-medium">$0.50</span>
                    </div>
                    <div className="flex justify-between font-bold pt-3 mt-3 border-t border-slate-200">
                      <span className="text-slate-900">Total Price</span>
                      <span className="text-slate-900">$10.80</span>
                    </div>
                    {/* Highlighting driver earnings */}
                    <div className="mt-2 p-3 bg-emerald-50 rounded-lg border border-emerald-100 flex justify-between items-center text-emerald-700 font-medium">
                       <span>Driver Earnings (85%)</span>
                       <span>$9.18</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Floating Action */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t border-slate-100 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center text-slate-600 font-medium bg-slate-50 py-2 px-4 rounded-xl border border-slate-200">
              <CreditCard className="w-5 h-5 text-slate-700 mr-3" />
              <span className="tracking-widest mr-1">••••</span> 4242
            </div>
          </div>
          <button
            onClick={requestRide}
            disabled={isRequesting}
            className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-2xl py-4 font-semibold text-lg transition-all active:scale-[0.98] shadow-md flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            {isRequesting ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Requesting...
              </span>
            ) : (
              <>
                Confirm {rides.find(r => r.id === selectedRide)?.name}
                <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
