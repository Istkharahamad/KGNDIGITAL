import React from 'react';

export const AboutSection = () => {
  return (
    <div id="about" className="py-24 bg-[#05070A] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-indigo-400 font-semibold tracking-widest text-xs uppercase mb-3">About Us</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Empowering Your Digital Journey
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-6">
            KGN Digital is a premier web and mobile app development agency founded by Istkhar Ahamad. We specialize in transforming bold ideas into powerful, scalable, and intuitive digital solutions. With a deep product-building expertise using the MERN stack and modern frameworks like Next.js and React Native, we deliver excellence across every line of code.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Our mission is to help businesses grow by creating dynamic, data-driven applications tailored to their unique needs. From crafting polished UI/UX to defining robust cloud architectures, we are committed to building your success.
          </p>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-3xl blur-[80px]"></div>
          <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-square lg:aspect-auto lg:h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Team" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
