/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Check, Star, Scissors, Heart, Sparkles, Clock, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Search, X } from "lucide-react";
import { SERVICES, BUNDLES, PORTFOLIO_IMAGES, TESTIMONIALS } from "../types";
import React, { useState, useMemo } from "react";

// --- Internal Visual Calendar Component ---
function VisualCalendar({ selectedDate, onSelectDate }: { selectedDate: string, onSelectDate: (date: string) => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const numDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    const days = [];
    
    // Empty slots for days before the 1st
    for (let i = 0; i < startDay; i++) days.push(null);
    for (let i = 1; i <= numDays; i++) days.push(i);
    
    return days;
  }, [currentMonth]);

  const isSelected = (day: number) => {
    if (!day) return false;
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return selectedDate === dateStr;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear();
  };

  // Disable past dates
  const isPast = (day: number) => {
    if (!day) return true;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  return (
    <div className="calendar-container bg-[#111] p-6 rounded-xl border border-gold/10">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-serif text-gold text-lg tracking-wider font-bold">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button onClick={handlePrevMonth} className="p-2 border border-gold/20 rounded-full text-gold hover:bg-gold/10"><ChevronLeft size={16} /></button>
          <button onClick={handleNextMonth} className="p-2 border border-gold/20 rounded-full text-gold hover:bg-gold/10"><ChevronRight size={16} /></button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2 text-center text-[10px] uppercase font-bold text-gold opacity-40 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, idx) => (
          <div key={idx} className="flex items-center justify-center aspect-square">
            {day ? (
              <button
                disabled={isPast(day)}
                onClick={() => {
                  const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  onSelectDate(dateStr);
                }}
                className={`w-full h-full text-[12px] font-bold rounded transition-all flex items-center justify-center
                  ${isSelected(day) ? 'bg-gold text-black' : isPast(day) ? 'text-[#333] cursor-not-allowed' : 'text-[#888] hover:bg-gold/10'}
                  ${isToday(day) && !isSelected(day) ? 'border border-gold/40' : ''}
                `}
              >
                {day}
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const pillars = [
    { title: "Precision", icon: <Scissors size={20} />, text: "Every cut and treatment is a masterclass in detail." },
    { title: "Purity", icon: <Sparkles size={20} />, text: "We use only the most refined, skin-friendly products." },
    { title: "Sanctuary", icon: <Heart size={20} />, text: "A peaceful escape from the bustling city life." }
  ];

  return (
    <section id="about" className="py-24 bg-cream overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-gold/20 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="card glass relative z-10">
                <div className="aspect-[4/5] relative rounded-lg overflow-hidden border border-gold/20">
                  <img
                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000"
                    alt="Salon Artist at work"
                    className="w-full h-full object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              {/* Secondary floating image for luxury feel */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-lg border-2 border-gold/30 overflow-hidden hidden md:block z-20 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
                  alt="Interior details"
                  className="w-full h-full object-cover grayscale opacity-90"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className=""
          >
            <div className="font-serif text-[16px] text-gold mb-6 border-b border-border-gold pb-2 uppercase tracking-[2.5px] inline-block">The Legacy of Shaine</div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">Crafting Beauty Through <span className="italic text-gold">Passion & Precision</span></h2>
            <p className="text-cream/60 text-[14px] leading-[1.8] mb-10 max-w-xl">
              Shaine Beauty Salon was founded on a simple yet profound principle: that beauty is as much about the experience as the result. In our JP Nagar sanctuary, we've blended traditional expertise with modern techniques to create a space where every client feels like royalty. 
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              {pillars.map((pillar, i) => (
                <div key={i} className="group">
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-black transition-all">
                    {pillar.icon}
                  </div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">{pillar.title}</h4>
                  <p className="text-[10px] text-cream/40 leading-relaxed uppercase tracking-tighter">{pillar.text}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gold/5 border border-gold/10 rounded-lg backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <Sparkles size={20} className="text-gold shrink-0 mt-1" />
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">The Sanctuary Standard</h4>
                  <p className="text-[11px] text-cream/60 leading-relaxed">
                    We uphold a high standard of etiquette to ensure every visit is a peaceful ritual. From our cancellation policy to our peaceful environment rules, we care about the harmony of our space.
                  </p>
                  <a href="#rules" className="inline-block mt-4 text-[9px] uppercase tracking-widest font-bold text-gold border-b border-gold/30 pb-0.5 hover:text-white hover:border-white transition-all">View Etiquette & Rules</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ServicesAndBooking() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [bookingStep, setBookingStep] = useState<'selection' | 'calendar' | 'details' | 'success'>('selection');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    requests: ''
  });

  const handleBook = (name: string) => {
    setSelectedService(name);
    setBookingStep('calendar');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectDate = (date: string) => {
    setFormData({ ...formData, date });
  };

  const selectTime = (time: string) => {
    setFormData({ ...formData, time });
  };

  const handleReset = () => {
    setSelectedService(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      requests: ''
    });
    setBookingStep('selection');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.time) {
      alert("Please select a time slot");
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          service: selectedService
        })
      });

      if (response.ok) {
        setBookingStep('success');
      } else {
        alert("Booking failed. Please try again.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("An error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"];

  const filteredBundles = BUNDLES.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredServices = SERVICES.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="services" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-20 relative px-4">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gold/40 group-focus-within:text-gold transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search services, bundles, or treatments..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111] border border-gold/10 p-5 pl-14 pr-14 rounded-full text-sm text-white focus:border-gold outline-none transition-all shadow-2xl glass"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-gold/40 hover:text-gold transition-colors"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[90%] h-[1px] bg-linear-to-r from-transparent via-gold/30 to-transparent"></div>
          </div>
          <div className="flex justify-center gap-6 mt-6 overflow-x-auto pb-2 scrollbar-none">
            {['Hair', 'Facial', 'Massage', 'Bridal'].map(tag => (
              <button 
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="text-[10px] uppercase tracking-widest font-bold text-gold/40 hover:text-gold transition-colors whitespace-nowrap"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Bundles Section */}
        {filteredBundles.length > 0 && (
          <div id="bundles" className="mb-32">
            <div className="text-center mb-16">
              <div className="font-serif text-[16px] text-gold mx-auto inline-block border-b border-border-gold pb-2 uppercase tracking-[1.5px] mb-4">Exclusive Service Bundles</div>
              <p className="text-[#888] text-[12px] mt-2 max-w-xl mx-auto">Save more with our curated aesthetic packages designed for total transformation.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {filteredBundles.map((bundle) => (
                <motion.div
                key={bundle.id}
                whileHover={{ y: -5 }}
                className="bg-linear-to-br from-[rgba(30,30,30,0.8)] to-[rgba(15,15,15,0.8)] border border-gold/30 rounded-lg p-10 relative overflow-hidden group backdrop-blur-md shadow-2xl"
              >
                <div className="absolute top-6 right-6 bg-gold text-black px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                  {bundle.discount}
                </div>
                <h3 className="text-2xl mb-4 font-bold text-white uppercase tracking-wider">{bundle.name}</h3>
                <p className="text-[#888] text-[11px] mb-6 leading-relaxed uppercase tracking-tighter">{bundle.description}</p>
                <ul className="space-y-3 mb-10">
                  {bundle.services.map(s => (
                    <li key={s} className="flex items-center gap-3 text-[13px] font-medium text-[#ccc]">
                      <div className="w-5 h-5 rounded bg-gold/20 flex items-center justify-center text-gold">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[#666] text-xs line-through block uppercase tracking-widest">₹{(bundle.price * 1.3).toFixed(0)}</span>
                    <span className="text-3xl font-bold text-gold">₹{bundle.price}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBook(bundle.name)}
                    className="bg-gold text-black px-8 py-3 rounded font-bold uppercase tracking-widest text-[12px] hover:bg-gold/90 transition-all shadow-lg"
                  >
                    Select & Book
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Services */}
      {filteredServices.length > 0 && (
        <div>
            <div className="flex justify-between items-end mb-16 px-4">
              <div className="font-serif text-[16px] text-gold border-b border-border-gold pb-2 uppercase tracking-[1.5px]">Individual Services</div>
              <p className="text-[#888] text-[11px] max-w-xs text-right hidden md:block uppercase">Bespoke grooming rituals crafted by the finest experts in Bengaluru.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <motion.div
                key={service.id}
                whileHover={{ y: -5 }}
                className="p-8 border border-gold/10 rounded-xl flex flex-col justify-between glass hover:border-gold/30 transition-all shadow-xl backdrop-blur-3xl group"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-gold uppercase tracking-widest text-[9px] font-bold px-3 py-1 bg-gold/5 border border-gold/10 rounded-full">{service.category}</span>
                    <div className="text-right">
                      <span className="text-gold font-bold text-2xl drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]">₹{service.price}</span>
                    </div>
                  </div>
                  <h4 className="text-[15px] font-bold text-white uppercase tracking-[1.5px] mb-3 group-hover:text-gold transition-colors">{service.name}</h4>
                  <p className="text-[#888] text-[11px] mb-8 leading-relaxed italic border-l border-gold/20 pl-3">{service.description}</p>
                </div>
                <div className="pt-6 border-t border-gold/5 mt-auto">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase tracking-widest text-[#555] font-bold mb-1">Duration</span>
                      <div className="flex items-center gap-1.5 text-gold text-[11px] font-bold tracking-tight">
                        <Clock size={12} className="opacity-70" />
                        {service.duration}
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBook(service.name)}
                      className="bg-linear-to-r from-gold via-[#c5a028] to-[#b8860b] text-black px-5 py-3 rounded-full font-bold uppercase tracking-[2px] text-[9px] shadow-[0_4px_15px_rgba(0,0,0,0.3)] border border-white/10 flex items-center gap-2 group/btn transition-all"
                    >
                      Book Now
                      <CalendarIcon size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

        {filteredBundles.length === 0 && filteredServices.length === 0 && (
          <div className="text-center py-20 border border-gold/5 rounded-3xl bg-ink/5 backdrop-blur-sm">
            <Search className="mx-auto text-gold/20 mb-6" size={48} />
            <h3 className="font-serif text-2xl text-gold/60 mb-2">No treatments found</h3>
            <p className="text-[#666] text-sm italic">Try searching for something else, like "Hair" or "Massage".</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-8 text-gold text-[10px] uppercase font-bold tracking-[2px] border-b border-gold/30 pb-1 hover:border-gold transition-all"
            >
              Show all services
            </button>
          </div>
        )}
      </div>

      {/* Booking Modal / Section Overlay */}
      {bookingStep !== 'selection' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/90 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-cream w-full max-w-xl rounded-xl p-10 overflow-hidden relative border border-gold/20 shadow-2xl backdrop-blur-3xl"
          >
            <button
              onClick={() => setBookingStep('selection')}
              className="absolute top-6 right-6 p-2 hover:bg-gold/10 text-gold rounded-full transition-colors"
            >
              <XIcon />
            </button>

            {bookingStep === 'calendar' ? (
              <div className="booking-calendar">
                <div className="font-serif text-[18px] text-gold border-b border-border-gold pb-2 uppercase tracking-[1.5px] mb-8 flex items-center gap-2">
                  <CalendarIcon size={18} /> Select Date & Time
                </div>
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <VisualCalendar selectedDate={formData.date} onSelectDate={selectDate} />
                  
                  <div className="time-slots">
                    <h4 className="text-[10px] uppercase tracking-widest text-[#666] font-bold mb-4">Available Times</h4>
                    {formData.date ? (
                      <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            onClick={() => selectTime(time)}
                            className={`p-3 rounded text-[11px] font-bold transition-all border
                              ${formData.time === time 
                                ? 'bg-gold text-black border-gold' 
                                : 'bg-[#161616] text-[#888] border-[#333] hover:border-gold opacity-100'}
                            `}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="h-[200px] flex items-center justify-center border border-gold/5 rounded-xl bg-ink/30 text-[11px] text-[#444] uppercase tracking-widest italic">
                        Please pick a date first
                      </div>
                    )}
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={!formData.date || !formData.time}
                      onClick={() => setBookingStep('details')}
                      className={`w-full bg-linear-to-r from-gold to-[#b8860b] text-black py-4 rounded font-bold uppercase tracking-widest text-[12px] mt-8 shadow-2xl transition-all ${(!formData.date || !formData.time) ? 'opacity-30 cursor-not-allowed' : ''}`}
                    >
                      Continue to Details
                    </motion.button>
                  </div>
                </div>
              </div>
            ) : bookingStep === 'details' ? (
              <div className="booking-form">
                <div className="font-serif text-[18px] text-gold border-b border-border-gold pb-2 uppercase tracking-[1.5px] mb-8 flex justify-between items-center">
                  <span>Contact Details</span>
                  <button onClick={() => setBookingStep('calendar')} className="text-[10px] text-gold/40 hover:text-gold transition-colors flex items-center gap-1 uppercase tracking-widest font-bold">
                    <ChevronLeft size={12} /> Edit Date
                  </button>
                </div>
                
                <div className="bg-[#111] p-4 rounded-lg border border-gold/10 mb-8 flex justify-between items-center">
                  <div>
                    <h4 className="text-gold uppercase tracking-widest text-[10px] font-bold mb-1">{selectedService}</h4>
                    <p className="text-[#666] text-[12px] font-serif italic">{formData.date} at {formData.time}</p>
                  </div>
                  <CalendarIcon className="text-gold/20" size={24} />
                </div>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <input required name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleInputChange} className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <input required name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <input required name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors" />
                  </div>
                  <textarea name="requests" rows={3} placeholder="Special Requests..." value={formData.requests} onChange={handleInputChange} className="w-full bg-[#111] border border-[#333] p-4 rounded text-xs text-white focus:border-gold outline-none transition-colors resize-none"></textarea>
                  
                  <motion.button
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className={`w-full bg-linear-to-r from-gold to-[#b8860b] text-black py-4 rounded font-bold uppercase tracking-widest text-[14px] mt-8 shadow-2xl transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                  </motion.button>
                </form>
              </div>
            ) : (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check size={40} />
                </div>
                <h3 className="text-4xl font-serif mb-4">You're all set!</h3>
                <p className="text-ink/60 mb-10">An appointment for <span className="text-ink font-bold">{selectedService}</span> has been scheduled. We'll contact you shortly to confirm.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={handleReset}
                    className="bg-gold text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-lg hover:shadow-gold/20 transition-all"
                  >
                    Book Another Service
                  </button>
                  <button
                    onClick={() => setBookingStep('selection')}
                    className="bg-ink text-cream px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function XIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
}

export function SalonEtiquette() {
  const rules = [
    {
      title: "Punctuality",
      description: "Please arrive 10 minutes prior to your scheduled treatment to relax and transition into our sanctuary.",
      icon: <Clock size={20} className="text-gold" />
    },
    {
      title: "Cancellations",
      description: "We kindly request 24 hours notice for any cancellations or rescheduling to avoid a cancellation fee.",
      icon: <X size={20} className="text-gold" />
    },
    {
      title: "Peaceful Environment",
      description: "To maintain tranquility, we request all guests keep mobile devices on silent and speak softly.",
      icon: <Heart size={20} className="text-gold" />
    },
    {
      title: "Your Well-being",
      description: "Please inform us of any medical conditions, allergies, or physical ailments before your treatment begins.",
      icon: <Check size={20} className="text-gold" />
    }
  ];

  return (
    <section id="rules" className="py-24 bg-ink text-cream relative overflow-hidden border-t border-white/5">
      {/* Decorative vertical text */}
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 vertical-rl rotate-180 text-[10px] uppercase tracking-[0.5em] text-gold/10 font-bold hidden xl:block select-none pointer-events-none">
        Sanctuary Etiquette & Rituals
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
              Salon <br /> <span className="text-gold italic">Etiquette</span>
            </div>
            <p className="text-cream/60 max-w-md leading-relaxed mb-12">
              To ensure the most sublime experience for all our guests, we kindly ask that you observe our sanctuary's traditions. These rituals preserve the tranquility we offer.
            </p>
            
            <div className="flex items-center gap-6">
               <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center">
                 <Sparkles size={20} className="text-gold" />
               </div>
               <div className="text-[11px] uppercase tracking-[2px] font-bold text-gold">Refined Rituals for a Refined You</div>
            </div>
          </div>

          <div className="grid gap-0">
            {rules.map((rule, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 p-8 border-b border-white/5 hover:bg-white/2 transition-colors group"
              >
                <div className="mt-1 transition-transform group-hover:scale-110">
                  {rule.icon}
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2 text-gold/90">{rule.title}</h4>
                  <p className="text-sm text-cream/50 leading-relaxed max-w-md">{rule.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="font-serif text-[16px] text-gold mx-auto inline-block border-b border-border-gold pb-2 uppercase tracking-[1.5px] mb-4">Portfolio Highlight</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTFOLIO_IMAGES.slice(0, 4).map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square bg-[#222] border border-[#333] rounded-lg overflow-hidden relative group"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-gold text-[10px] uppercase tracking-widest font-bold">{img.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
