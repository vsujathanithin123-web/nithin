/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Menu, X, Scissors, Heart, Phone, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Bundles', href: '#bundles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#161616] to-cream border-b border-[#332b1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl tracking-widest text-gold hover:opacity-80 transition-opacity cursor-pointer uppercase">
              Shaine Beauty Salon
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[12px] uppercase tracking-[1.5px] font-semibold text-[#999] hover:text-gold transition-colors"
              >
                {item.name}
              </a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold text-black px-6 py-2 text-[12px] uppercase tracking-widest font-bold rounded hover:bg-gold/90 transition-all shadow-lg"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ink p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-t border-ink/5"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-sm font-medium uppercase tracking-widest text-ink hover:text-gold"
              >
                {item.name}
              </a>
            ))}
            <button
              className="w-full text-left px-3 py-4 text-sm font-semibold uppercase tracking-widest text-gold"
              onClick={() => {
                setIsOpen(false);
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Book Appointment
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-cream">
      <div className="absolute inset-0 z-0 text-silver">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
          alt="Beauty Salon Interior"
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-transparent to-cream" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">
            Welcome to Excellence
          </span>
          <h1 className="text-6xl md:text-8xl text-ink mb-8 leading-[0.9] font-serif uppercase tracking-tight">
            The Art of <br />
            <span className="text-gold italic">Refined</span> Beauty
          </h1>
          <p className="text-[#ccc] text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience premium grooming and aesthetic excellence in the heart of Bengaluru. Shaine Beauty Salon offers bespoke services tailored to your unique elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-linear-to-r from-gold to-[#b8860b] text-black px-10 py-5 rounded font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-all shadow-xl"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-gold/30 text-gold px-10 py-5 rounded font-bold uppercase tracking-widest text-sm hover:bg-gold/10 transition-colors backdrop-blur-sm"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Make Appointment
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/30"
      >
        <div className="w-px h-16 bg-gradient-to-b from-gold/50 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
