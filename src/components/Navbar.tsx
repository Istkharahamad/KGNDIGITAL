import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-[#05070A]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white uppercase">
              KGN<span className="text-indigo-400">Digital</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#technologies" className="hover:text-white transition-colors">Technologies</a>
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
          </div>
          <div className="hidden md:flex">
            <a href="#contact">
              <button className="px-5 py-2.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-full text-white transition-all text-sm font-semibold">
                Contact Us
              </button>
            </a>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-400 hover:text-white p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#05070A] border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 pt-2 pb-6 space-y-1">
              <a href="#home" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">Home</a>
              <a href="#services" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">Services</a>
              <a href="#portfolio" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">Portfolio</a>
              <a href="#technologies" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">Technologies</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">About Us</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white block py-3 text-base font-medium">Contact Us</a>
              <button className="w-full text-left mt-4 text-indigo-400 font-semibold py-3">Talk to Sales</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
