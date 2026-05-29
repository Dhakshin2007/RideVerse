import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, MapPin, Navigation } from 'lucide-react';

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="h-full w-full bg-white flex flex-col relative font-sans">
      {/* Dynamic Top Block */}
      <div className="bg-white border-b border-slate-200 pt-14 pb-6 px-4 z-10 shadow-sm relative overflow-hidden">
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold text-slate-900 ml-2 tracking-tight">Plan your ride</h1>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 relative">
          {/* Connecting line */}
          <div className="absolute left-7 top-9 bottom-9 w-0.5 bg-slate-200 flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-slate-900 absolute -top-1 -ml-[3px]" />
            <div className="w-2 h-2 rounded-full border-2 border-slate-900 bg-white absolute -bottom-1 -ml-[3px]" />
          </div>

          <div className="flex flex-col space-y-4 ml-8">
            <input
              type="text"
              className="w-full bg-transparent text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-0 text-base font-medium py-1"
              placeholder="Current Location"
              value="1 Ferry Building, San Francisco"
              readOnly
            />
            <div className="h-px bg-slate-200 w-full" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-0 text-base font-medium py-1"
              placeholder="Where to?"
            />
          </div>
        </div>
      </div>

      {/* Results Block */}
      <div className="flex-1 overflow-y-auto px-4 py-6 z-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {!query ? (
            <>
              <div className="flex items-center text-slate-500 text-sm font-semibold mb-4 px-2 tracking-wide uppercase">
                 Recent Places
              </div>
              <div className="space-y-1">
                <LocationItem icon={Clock} title="San Francisco Airport" subtitle="SFO, Terminal 2" nav={() => navigate('/rider/booking')} />
                <LocationItem icon={MapPin} title="Golden Gate Park" subtitle="San Francisco, CA" nav={() => navigate('/rider/booking')} />
              </div>
            </>
          ) : (
            <div className="space-y-1">
               <LocationItem icon={MapPin} title="Salesforce Tower" subtitle="415 Mission St, San Francisco" nav={() => navigate('/rider/booking')} highlight />
               <LocationItem icon={MapPin} title="SAP Center" subtitle="525 W Santa Clara St, San Jose" nav={() => navigate('/rider/booking')} />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function LocationItem({ icon: Icon, title, subtitle, nav, highlight }: any) {
  return (
    <button onClick={nav} className="w-full text-left flex items-center p-4 hover:bg-slate-50 rounded-2xl group transition-all">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 transition-colors ${highlight ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500 group-hover:text-slate-900 group-hover:bg-slate-200'}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 flex flex-col justify-center border-b border-slate-100 pb-4 group-hover:border-transparent pt-4">
        <div className="font-semibold text-slate-900 mb-0.5">{title}</div>
        <div className="text-sm text-slate-500">{subtitle}</div>
      </div>
    </button>
  );
}
