import React from 'react';
import { Zap, Globe, Triangle, Shield, Hexagon } from 'lucide-react';

export const ClientsSection = () => {
  const clients = [
    { name: "Acme Corp", Icon: Zap },
    { name: "GlobalTech", Icon: Globe },
    { name: "Nexus", Icon: Triangle },
    { name: "Vanguard", Icon: Shield },
    { name: "Horizon", Icon: Hexagon },
  ];

  return (
    <div className="py-20 bg-[#0A0D14] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <p className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-10">
          Trusted by Innovative Teams Worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
          {clients.map((client, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-2 text-slate-400 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:text-white transition-all duration-300 cursor-default"
            >
              <client.Icon className="w-8 h-8" />
              <span className="font-bold text-2xl tracking-tighter">{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
