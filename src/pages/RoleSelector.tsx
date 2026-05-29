import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Car, User, ShieldCheck, ArrowRight } from 'lucide-react';

export default function RoleSelector() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 relative overflow-hidden font-sans">
      
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="z-10 text-center mb-12"
      >
        <div className="h-12 w-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Car className="text-white w-6 h-6" />
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-3">
          Platform Environments
        </h1>
        <p className="text-slate-500 text-base max-w-sm mx-auto">
          Select an environment to preview the prototype functionality.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl z-10">
        <RoleCard 
          to="/rider/splash"
          icon={<User className="w-6 h-6" />}
          title="Rider Application"
          description="Test consumer booking flows, real-time tracking, and payment processing."
          delay={0.1}
        />
        <RoleCard 
          to="/driver"
          icon={<Car className="w-6 h-6" />}
          title="Driver Application"
          description="Test operator dispatch, route navigation, and earnings management."
          delay={0.2}
        />
        <RoleCard 
          to="/admin"
          icon={<ShieldCheck className="w-6 h-6" />}
          title="Admin Console"
          description="Test fleet operations, system telemetry, and administrative controls."
          delay={0.3}
        />
      </div>
    </div>
  );
}

function RoleCard({ to, icon, title, description, delay }: { to: string, icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="h-full"
    >
      <Link 
        to={to} 
        className="group relative flex flex-col h-full bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
      >
        <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 bg-slate-100 text-slate-700 transition-colors group-hover:bg-slate-900 group-hover:text-white">
          {icon}
        </div>
        
        <h3 className="text-lg font-medium text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">{description}</p>
        
        <div className="flex items-center text-sm font-medium text-slate-900 mt-auto">
          Launch App <ArrowRight className="w-4 h-4 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
        </div>
      </Link>
    </motion.div>
  );
}
