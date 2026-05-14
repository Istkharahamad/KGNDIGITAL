import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const FeaturesSection = () => {
  const features = [
    'Fast Delivery', 'SEO Friendly', 'Responsive Design', 'Secure Systems',
    'Scalable Architecture', '24/7 Support', 'Modern UI/UX', 'High Performance'
  ];

  return (
    <div className="py-24 relative z-10 bg-[#0A0C10]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-3">Why Choose Us</div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Engineered for <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Performance</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              We partner with businesses to establish a powerful online presence with modern technology 
              and world-class design. Our goal is to build your business, not just software.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0 border border-indigo-500/30">
                    <CheckCircle2 className="h-3 w-3 text-indigo-400" />
                  </div>
                  <span className="text-slate-300 font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <button className="px-6 py-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-full text-white transition-all text-sm font-semibold inline-flex items-center">
                Learn More About Our Process
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="relative lg:ml-10">
            {/* Ambient Backlight */}
            <div className="absolute inset-0 bg-indigo-500/20 blur-[80px] rounded-full transform -rotate-12"></div>
            
            <div className="relative bg-[#161B22]/80 backdrop-blur-xl border border-white/10 p-2 rounded-3xl shadow-2xl overflow-hidden">
               <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070" 
                  alt="Dashboard Preview" 
                  className="rounded-2xl w-full h-[500px] object-cover object-left opacity-90"
                />
            </div>
            
            {/* Floating Card UI */}
            <div className="absolute -bottom-8 -left-8 bg-[#111] border border-white/10 rounded-2xl shadow-2xl p-6 w-64 hidden sm:block">
              <div className="flex justify-between items-center mb-4">
                <div className="text-sm font-semibold text-white">Conversion</div>
                <div className="text-xs text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded">+12.4%</div>
              </div>
              <div className="flex justify-between items-end h-20 gap-2">
                <div className="w-full bg-indigo-500/20 h-[40%] rounded-sm"></div>
                <div className="w-full bg-indigo-500/40 h-[60%] rounded-sm"></div>
                <div className="w-full bg-indigo-500/60 h-[90%] rounded-sm"></div>
                <div className="w-full bg-indigo-500/40 h-[70%] rounded-sm"></div>
                <div className="w-full bg-indigo-500 h-[100%] rounded-sm shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
