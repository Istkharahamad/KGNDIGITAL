import React from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Smartphone, 
  Paintbrush, 
  ShoppingCart, 
  Server, 
  Megaphone, 
  Search, 
  Wrench 
} from 'lucide-react';

export const ServicesSection = () => {
  const services = [
    { name: 'Website Development', icon: Code, desc: 'High-converting landing pages to complex web applications.' },
    { name: 'Mobile App Development', icon: Smartphone, desc: 'Native iOS & Android apps built for performance and user experience.' },
    { name: 'UI/UX Design', icon: Paintbrush, desc: 'Beautiful, intuitive interfaces designed for maximum engagement.' },
    { name: 'E-commerce Solutions', icon: ShoppingCart, desc: 'Scalable online stores engineered to increase your sales.' },
    { name: 'Custom Software', icon: Server, desc: 'Bespoke business tools to streamline your operations.' },
    { name: 'Digital Marketing', icon: Megaphone, desc: 'Data-driven campaigns to grow your brand presence.' },
    { name: 'SEO Optimization', icon: Search, desc: 'Top rankings and organic traffic growth for your business.' },
    { name: 'Maintenance & Support', icon: Wrench, desc: 'Reliable 24/7 support to keep your digital assets running smoothly.' },
  ];

  return (
    <div id="services" className="py-24 relative z-10 border-t border-white/5 bg-[#05070A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-3">Our Expertise</div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Premium Services</h2>
          </div>
          <p className="text-slate-400 max-w-md text-lg">Comprehensive digital solutions engineered for scale and unmatched performance.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-[#111] border border-white/5 hover:border-indigo-500/30 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-16 h-16 bg-indigo-500/20 blur-2xl rounded-full"></div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors border border-white/5 group-hover:border-indigo-500/30">
                  <service.icon className="h-6 w-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{service.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
