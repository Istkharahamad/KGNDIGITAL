import React from 'react';
import { Mail, Phone, Linkedin, Github,Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#05070A] py-16 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
        <div className="md:col-span-12 lg:col-span-5">
           <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white uppercase">
              KGN<span className="text-indigo-400">Digital</span>
            </span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed text-sm">
            Transforming ideas into digital success. We build powerful websites and apps that grow your business.
          </p>
          
          <div className="flex flex-col gap-3 mb-8 text-slate-400 text-sm">
            <a href="mailto:istkharahamad1502@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              istkharahamad1502@gmail.com
            </a>
            <a href="tel:+919889470716" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              +91-9889470716
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://linkedin.com/in/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-white/5 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://github.com/istkharahamad1502" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-white/5 transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-white/5 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div className="md:col-span-4 lg:col-span-2">
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Services</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-400">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Web Development</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Mobile Apps</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">UI/UX Design</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">E-commerce</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-4 lg:col-span-2">
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Company</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-400">
            <li><a href="#about" className="hover:text-indigo-400 transition-colors">About Us</a></li>
            <li><a href="#portfolio" className="hover:text-indigo-400 transition-colors">Portfolio</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
            <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-4 lg:col-span-3">
          <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">Stay Updated</h4>
          <div className="flex">
            <input type="email" placeholder="Enter email" className="bg-[#111] border border-white/10 rounded-l-lg px-4 py-2 w-full text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
            <button className="bg-indigo-600 text-white rounded-r-lg px-4 py-2 font-semibold text-sm hover:bg-indigo-500 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
        <div>© {new Date().getFullYear()} KGN Digital. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
