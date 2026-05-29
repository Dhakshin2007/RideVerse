import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full flex flex-col bg-white p-6 font-sans">
      <div className="flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
            Let's get going
          </h1>
          <p className="text-slate-500 mb-8 max-w-xs">
            Enter your phone number to proceed. Transparent pricing awaits.
          </p>

          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all font-medium"
                autoComplete="off"
              />
            </div>

            <button
              onClick={() => navigate('/rider/home')}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-2xl py-4 font-semibold flex items-center justify-center transition-colors shadow-md"
            >
              Continue <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="h-px bg-slate-100 flex-1" />
            <span className="text-slate-400 text-sm px-4">or continue with</span>
            <div className="h-px bg-slate-100 flex-1" />
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => navigate('/rider/home')}
              className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-2xl py-3.5 font-medium flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </button>
            <button
              onClick={() => navigate('/rider/home')}
              className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-2xl py-3.5 font-medium flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <Mail className="w-5 h-5 mr-3 text-slate-400" />
              Email
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center pb-4 pt-8"
      >
        <div className="inline-flex items-center text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-medium mb-4 border border-emerald-100">
          <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
          Secure & Encrypted
        </div>
        <p className="text-slate-500 text-xs text-balance">
          By proceeding, you consent to get calls, WhatsApp or SMS messages, including by automated means, from RideVerse and its affiliates.
        </p>
      </motion.div>
    </div>
  );
}
