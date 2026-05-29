import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Star, CreditCard, Receipt, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Payment() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col pt-16 px-6 relative overflow-y-auto pb-10 font-sans">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-slate-200/50 to-transparent pointer-events-none" />

      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}
        className="mx-auto bg-slate-900 rounded-full p-4 mb-6 shadow-lg z-10"
      >
        <Check className="w-10 h-10 text-white border-2 border-white rounded-full p-1" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 z-10">
        <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">You've arrived!</h1>
        <p className="text-slate-500 text-lg">Hope you enjoyed the ride.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-slate-200 rounded-3xl p-6 mb-6 shadow-sm z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="text-4xl font-black text-slate-900">$12.45</div>
          <div className="flex items-center text-slate-700 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold">
            <CreditCard className="w-5 h-5 mr-2 text-slate-900" />
            <span className="tracking-widest mr-1">••••</span> 4242
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <button className="w-full flex justify-between items-center text-slate-600 hover:text-slate-900 transition-colors font-medium">
            <span className="flex items-center"><Receipt className="w-5 h-5 mr-3 text-slate-400" /> View Receipt Breakdown</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-slate-200 rounded-3xl p-6 mb-8 flex flex-col items-center text-center shadow-sm z-10">
        <div className="relative mb-4">
           <img src="https://i.pravatar.cc/150?u=a0425" alt="Driver" className="w-24 h-24 rounded-full border border-slate-200 object-cover shadow-sm" />
           <div className="absolute -bottom-2 bg-slate-900 border-2 border-white text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap left-1/2 -translate-x-1/2">
               Driver Michael
           </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Rate your trip</h2>

        <div className="flex space-x-3 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => setRating(star)} className="focus:outline-none transition-transform active:scale-90 p-1">
              <Star className={cn(
                "w-10 h-10 transition-colors duration-300",
                star <= rating ? "text-amber-400 fill-amber-400 drop-shadow-sm" : "text-slate-300"
              )} />
            </button>
          ))}
        </div>

        <AnimatePresence>
          {rating > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="w-full overflow-hidden">
              <textarea
                placeholder="Add a compliment or comment..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 text-base focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all mb-2 resize-none h-28"
              />
              <div className="flex gap-2 pb-2 overflow-x-auto no-scrollbar">
                 <span className="shrink-0 bg-slate-100 border border-slate-200 px-4 py-2 rounded-full text-xs font-medium text-slate-700">Clean car</span>
                 <span className="shrink-0 bg-slate-100 border border-slate-200 px-4 py-2 rounded-full text-xs font-medium text-slate-700">Great driving</span>
                 <span className="shrink-0 bg-slate-100 border border-slate-200 px-4 py-2 rounded-full text-xs font-medium text-slate-700">Good music</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <button
        onClick={() => navigate('/rider/home')}
        className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-2xl py-4 font-bold text-lg shadow-md shrink-0 transition-transform active:scale-[0.98] mt-auto z-10 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
      >
        Done
      </button>
    </div>
  );
}
