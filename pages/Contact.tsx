
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Globe, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-32"
        >
          <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-none">Let's Ignite <br /><span className="text-primary-500">Growth</span>.</h1>
          <p className="text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Stop guessing. Start dominating. Connect with our senior strategists for a high-impact consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-14"
          >
            <div className="space-y-12">
              {[
                { icon: Mail, title: 'Inbound Inquiries', values: ['hello@virtuoreach.space', 'sales@virtuoreach.space'], color: 'bg-primary-500/10 border-primary-500/20 text-primary-500' },
                { icon: Phone, title: 'Priority Access', values: ['+94 74 252 0766', 'Available 24/7 Support'], color: 'bg-orange-600/10 border-orange-600/20 text-orange-500' },
                { icon: MapPin, title: 'Strategic HQ', values: ['Virtuo Reach LTD', 'Devinuwara , Matara , Sri Lanka'], color: 'bg-amber-600/10 border-amber-600/20 text-amber-500' }
              ].map((item, i) => (
                <div key={i} className="flex gap-10 group">
                  <div className={`w-20 h-20 rounded-[2.5rem] border flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg ${item.color}`}>
                    <item.icon size={36} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase">{item.title}</h3>
                    {item.values.map((v, idx) => (
                      <p key={idx} className="text-slate-400 text-xl font-medium leading-tight">{v}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <motion.div 
              whileHover={{ y: -8 }}
              className="p-14 glass-panel rounded-[4rem] border-primary-500/30 shadow-[0_20px_50px_-20px_rgba(249,115,22,0.15)] relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 blur-[40px] rounded-full group-hover:bg-primary-500/10 transition-colors"></div>
              <h4 className="text-2xl font-black mb-6 flex items-center gap-4">
                <Globe size={32} className="text-primary-500 animate-spin-slow" /> Global Command
              </h4>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                We collaborate with talent across regions to keep your brand moving forward, day and night.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-12 md:p-20 glass-panel rounded-[5rem] relative overflow-hidden shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] border border-white/5"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/98 rounded-[5rem] z-10 p-16 text-center"
                >
                  <div className="w-28 h-28 bg-primary-500 rounded-full flex items-center justify-center text-white mb-10 shadow-2xl shadow-primary-500/40 animate-bounce">
                    <Send size={48} />
                  </div>
                  <h3 className="text-5xl font-black mb-6 tracking-tighter">Transmission Successful</h3>
                  <p className="text-slate-400 text-xl font-medium">Your message has been sent successfully. One of our specialists will be in touch with you soon.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-14 px-10 py-4 glass-panel hover:bg-white/10 text-white rounded-full font-black uppercase tracking-widest text-sm transition-all"
                  >
                    Resubmit Inbound
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-10"
                >
                  <div className="grid grid-cols-1 gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Full Identity</label>
                      <input 
                        required
                        type="text" 
                        placeholder="ALEX RIVERA"
                        className="w-full bg-slate-800/40 border-2 border-white/5 rounded-[2rem] px-8 py-5 focus:outline-none focus:border-primary-500 transition-all text-white font-bold placeholder:text-slate-700 placeholder:uppercase"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Encrypted Email</label>
                      <input 
                        required
                        type="email" 
                        placeholder="ALEX@VENTURES.COM"
                        className="w-full bg-slate-800/40 border-2 border-white/5 rounded-[2rem] px-8 py-5 focus:outline-none focus:border-primary-500 transition-all text-white font-bold placeholder:text-slate-700 placeholder:uppercase"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Objective</label>
                    <div className="relative">
                      <select className="w-full bg-slate-800/40 border-2 border-white/5 rounded-[2rem] px-8 py-5 focus:outline-none focus:border-primary-500 transition-all text-slate-200 font-bold appearance-none cursor-pointer uppercase tracking-tight">
                        <option>RAPID MARKET EXPANSION</option>
                        <option>FULL REVENUE ACCELERATION</option>
                        <option>TECHNICAL INFRASTRUCTURE OVERHAUL</option>
                        <option>PERFORMANCE MARKETING AUDIT</option>
                        <option>OTHER STRATEGIC PARTNERSHIP</option>
                      </select>
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-primary-500">
                        <ArrowRight size={24} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Project Brief</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="DESCRIBE YOUR CURRENT REVENUE BOTTLENECKS..."
                      className="w-full bg-slate-800/40 border-2 border-white/5 rounded-[2rem] px-8 py-5 focus:outline-none focus:border-primary-500 transition-all text-white font-bold placeholder:text-slate-700 placeholder:uppercase resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-6 bg-primary-500 hover:bg-primary-600 text-white rounded-[2rem] font-black text-2xl transition-all shadow-[0_20px_60px_-15px_rgba(249,115,22,0.5)] active:scale-95 flex items-center justify-center gap-5 group uppercase tracking-tighter"
                  >
                    Initialize Growth <Send size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <p className="text-[10px] text-center text-slate-600 font-black uppercase tracking-[0.2em] leading-relaxed">
                    By submitting, you consent to high-speed communication under our <a href="#" className="text-primary-500 hover:underline">Priority Partner Terms</a>.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
