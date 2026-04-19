/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageSquare } from "lucide-react";
import { TESTIMONIALS } from "../types";

export function Testimonials() {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="font-serif text-[16px] text-gold mx-auto inline-block border-b border-border-gold pb-2 uppercase tracking-[1.5px] mb-12">Customer Reflections</div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-xl border border-gold/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 justify-center text-gold mb-6 opacity-60">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-[#aaa] font-serif text-[13px] italic leading-[1.5] mb-8">"{t.text}"</p>
              </div>
              <div className="border-t border-gold/10 pt-6">
                <h4 className="font-bold text-[11px] tracking-widest uppercase text-gold">{t.name}</h4>
                <p className="text-[9px] text-[#666] font-bold uppercase tracking-tighter mt-1">{t.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          <div className="flex flex-col justify-center">
            <div className="font-serif text-[18px] text-gold border-b border-border-gold pb-2 uppercase tracking-[1.5px] inline-block mb-12 self-start">Get in Touch</div>
            <h2 className="text-6xl mb-12 leading-[0.9] font-serif text-white uppercase tracking-tight">Let's Reveal Your <br /><span className="italic text-gold leading-normal transition-all hover:tracking-widest">True Radiance</span></h2>
            
            <div className="contact-info text-[11px] leading-[1.8] text-[#999] space-y-10">
              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 bg-[#161616] border border-[#332b1a] rounded-full flex items-center justify-center text-gold shrink-0 transition-transform group-hover:scale-110">
                  <MapPin size={24} />
                </div>
                <p className="max-w-xs leading-relaxed group-hover:text-gold transition-colors">
                  Oppsite-Ashreya School Building 4 2nd Cross, Bengaluru, Karnataka 560078
                </p>
              </div>

              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 bg-[#161616] border border-[#332b1a] rounded-full flex items-center justify-center text-gold shrink-0 transition-transform group-hover:scale-110">
                  <Phone size={24} />
                </div>
                <p className="text-gold text-xl font-bold tracking-[2px]">078995 54532</p>
              </div>

              <div className="social-links flex gap-3 mt-4">
                <div className="social-icon w-10 h-10 bg-[#222] border border-[#332b1a] rounded-full flex items-center justify-center text-gold cursor-pointer hover:bg-gold hover:text-black transition-all"><Instagram size={18} /></div>
                <div className="social-icon w-10 h-10 bg-[#222] border border-[#332b1a] rounded-full flex items-center justify-center text-gold cursor-pointer hover:bg-gold hover:text-black transition-all"><Facebook size={18} /></div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-12 shadow-2xl relative border border-gold/20"
          >
            <div className="font-serif text-[16px] text-gold mb-8 border-b border-border-gold pb-2 uppercase tracking-[1px]">Book Appointment</div>
            <form className="space-y-6 booking-form">
              <div className="grid md:grid-cols-2 gap-8">
                <input type="text" className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors" placeholder="Full Name" />
                <input type="email" className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors" placeholder="Email Address" />
              </div>
              <select className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors appearance-none">
                <option>General Inquiry</option>
                <option>Booking Problem</option>
                <option>Special Event / Bridal</option>
              </select>
              <textarea rows={4} className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors resize-none" placeholder="How can we help you look your best today?"></textarea>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-linear-to-r from-gold to-[#b8860b] text-black py-4 rounded font-bold uppercase tracking-widest text-[14px] mt-8 shadow-2xl transition-all"
              >
                Send Inquiry
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SocialFeed() {
  const posts = [
    { id: 1, url: "https://picsum.photos/seed/salon1/600/600", likes: "124", caption: "Premium Hair Spa #ShaineBeauty" },
    { id: 2, url: "https://picsum.photos/seed/salon2/600/600", likes: "89", caption: "Bridal Transformation ✨" },
    { id: 3, url: "https://picsum.photos/seed/salon3/600/600", likes: "210", caption: "Nail Art Perfection 💅" },
    { id: 4, url: "https://picsum.photos/seed/salon4/600/600", likes: "156", caption: "Glow with our Facials" },
    { id: 5, url: "https://picsum.photos/seed/salon5/600/600", likes: "95", caption: "Precision Detailings" },
    { id: 6, url: "https://picsum.photos/seed/salon6/600/600", likes: "112", caption: "Visit us today!" },
  ];

  return (
    <section className="py-24 bg-cream border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="font-serif text-[16px] text-gold border-b border-border-gold pb-2 uppercase tracking-[1.5px] inline-block mb-4">Instagram Feed</div>
            <h2 className="text-3xl font-serif text-white uppercase tracking-tight">Stay Connected <span className="italic text-gold">@shainebeauty</span></h2>
          </div>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            href="#" 
            className="text-gold text-[10px] uppercase tracking-widest font-bold border border-gold/30 px-6 py-2 rounded-full hover:bg-gold hover:text-black transition-all"
          >
            Follow Us
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ scale: 0.98 }}
              className="aspect-square relative group overflow-hidden cursor-pointer"
            >
              <img 
                src={post.url} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={post.caption}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <Star className="text-gold mb-2" size={16} fill="currentColor" />
                <p className="text-[10px] text-white uppercase tracking-tighter opacity-80">{post.caption}</p>
                <span className="text-gold text-[9px] mt-2 font-bold">{post.likes} LIKES</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream text-ink py-20 border-t border-[#332b1a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <span className="font-serif text-3xl tracking-widest text-gold uppercase">SHAINE</span>
            </div>
            <p className="text-[#999] max-w-sm text-xs leading-relaxed mb-8 uppercase tracking-wider">
              Bringing elite beauty services and refined grooming experiences to Bengaluru. Our journey is defined by passion, precision, and the happiness of our clients.
            </p>
          </div>
          
          <div>
            <h4 className="text-gold uppercase tracking-widest text-[10px] font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-[#888] text-[11px] uppercase font-bold tracking-widest">
              <li className="hover:text-gold cursor-pointer transition-colors"><a href="#about">About Our Studio</a></li>
              <li className="hover:text-gold cursor-pointer transition-colors"><a href="#services">Premium Services</a></li>
              <li className="hover:text-gold cursor-pointer transition-colors"><a href="#portfolio">Our Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold uppercase tracking-widest text-[10px] font-bold mb-8">Studio Hours</h4>
            <ul className="space-y-4 text-[#888] text-[11px] uppercase font-bold tracking-widest">
              <li className="flex justify-between"><span>Mon - Sun</span> <span className="text-gold">10:00 AM - 8:30 PM</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-10 flex flex-col md:row-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-[#666] text-[10px] uppercase tracking-widest">© 2026 Shaine Beauty Salon. All beauty reserved.</p>
        </div>
      </div>
    </footer>
  );
}
