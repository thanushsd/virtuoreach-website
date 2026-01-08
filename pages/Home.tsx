
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, CheckCircle2, Zap, TrendingUp, BarChart3, Users, Globe, Cpu, Code, Palette } from 'lucide-react';
import { SERVICES, PROJECTS } from '../constants';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

// Map service IDs to specific icons for the home page
const getIcon = (id: string) => {
  switch (id) {
    case 'product-engineering': return Cpu;
    case 'web-development': return Code;
    case 'ui-ux-design': return Palette;
    case 'digital-marketing-seo': return TrendingUp;
    default: return Zap;
  }
};

const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-glow pointer-events-none opacity-40"></div>
      <div className="absolute top-[10%] right-[10%] w-72 h-72 bg-primary-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[40%] left-[5%] w-[30rem] h-[30rem] bg-orange-600/5 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-bold text-primary-400 mb-10 tracking-widest uppercase"
          >
            <Zap size={14} className="animate-pulse" /> <span>Digital Growth Experts</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]"
          >
            Design, Build & <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-orange-500 to-amber-300">
              Scale Your Brand
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            We don't just market products; we engineer ecosystems for hyper growth. 
            The tech-first digital agency for ambitious founders.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto px-10 py-5 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-black text-lg transition-all shadow-2xl shadow-primary-500/30 flex items-center justify-center gap-2 group active:scale-95"
            >
              Start Free Audit <ArrowUpRight size={22} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 glass-panel hover:bg-white/10 text-white rounded-full font-black text-lg transition-all flex items-center justify-center gap-3 border border-white/10 active:scale-95 group">
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><Play size={14} fill="white" className="ml-1" /></div>
              See Our Work
            </button>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="mt-28 grid grid-cols-2 md:grid-cols-4 gap-12 py-12 border-y border-white/5"
          >
            {[
              { label: 'Completed Digital Projects', value: '15+', icon: TrendingUp },
              { label: 'Average ROI for Active Clients', value: '3–5×', icon: BarChart3 },
              { label: 'Client Retention', value: '98%', icon: Users },
              { label: 'Founder-Led Delivery', value: '100%', icon: Globe },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="text-center group">
                <div className="inline-flex p-3 rounded-2xl bg-primary-500/5 text-primary-500 mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon size={24} />
                </div>
                <div className="text-4xl md:text-5xl font-black mb-1">{stat.value}</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section - Included with Updated Order */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            {...fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20"
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">The Growth Arsenal</h2>
              <p className="text-xl text-slate-400 leading-relaxed">
                Our core competencies are built on the intersection of deep engineering and aggressive growth marketing.
              </p>
            </div>
            <Link to="/services" className="px-8 py-3 glass-panel rounded-full text-sm font-bold uppercase tracking-widest hover:text-primary-500 transition-all flex items-center gap-3 mb-2">
              All Capabilities <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {SERVICES.map((service) => {
              const Icon = getIcon(service.id);
              return (
                <motion.div 
                  key={service.id} 
                  variants={fadeInUp}
                  className="group glass-panel p-10 rounded-[3rem] hover:border-primary-500/40 transition-all duration-500 hover:-translate-y-3 flex flex-col h-full shadow-lg"
                >
                  <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center text-primary-500 mb-10 group-hover:bg-primary-500 group-hover:text-white transition-all shadow-md group-hover:shadow-primary-500/20">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tight leading-tight uppercase">{service.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed mb-10 flex-grow font-medium">{service.description}</p>
                  <ul className="space-y-4">
                    {service.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-xs font-black text-slate-300 uppercase tracking-tight">
                        <CheckCircle2 size={16} className="text-primary-500" /> {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects - Digital Masterpieces */}
      <section className="py-24 px-6 bg-slate-950/40">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">Digital Masterpieces</h2>
            <p className="text-xl text-slate-400">Where data meets design. Explore our latest success stories.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {PROJECTS.slice(0, 2).map((project, i) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`group relative rounded-[3rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] bg-slate-900 border border-white/5 ${i === 1 ? 'md:mt-24' : ''}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0" />
                </div>
                
                {/* Content Overlay with Fixed Padding */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-10 sm:p-14">
                  <div className="inline-block self-start px-3 py-1 bg-primary-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md mb-6 shadow-lg shadow-primary-500/30">
                    {project.category}
                  </div>
                  <h3 className="text-4xl font-black mb-5 group-hover:text-primary-400 transition-colors tracking-tighter leading-none">{project.title}</h3>
                  <p className="text-slate-300 text-lg mb-10 line-clamp-2 max-w-lg leading-relaxed font-medium">{project.description}</p>
                  <button className="flex items-center gap-3 text-white font-black text-sm uppercase tracking-widest hover:text-primary-400 transition-all group/btn border-b border-transparent hover:border-primary-400 self-start pb-1">
                    See Success Story <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Orange Version */}
      <section className="py-24 px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto rounded-[4rem] p-16 md:p-28 relative overflow-hidden bg-gradient-to-br from-primary-600 to-orange-900 shadow-[0_30px_100px_-20px_rgba(249,115,22,0.4)] text-center"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -mr-48 -mt-48"></div>
          <h2 className="text-5xl md:text-7xl font-black mb-10 relative z-10 leading-none tracking-tighter">Accelerate Your <br />Market Dominance</h2>
          <p className="text-white/90 mb-14 text-xl md:text-2xl relative z-10 max-w-2xl mx-auto leading-relaxed font-medium">Join 100+ brands disrupting their industries with VirtuoReach. Let's engineer your growth today.</p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center relative z-10">
            <Link to="/contact" className="px-14 py-6 bg-white text-slate-900 rounded-full font-black text-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-3 shadow-2xl active:scale-95">
              Book Strategy Session <ArrowUpRight size={24} />
            </Link>
            <button className="px-14 py-6 border-2 border-white/40 text-white rounded-full font-black text-xl hover:bg-white/10 transition-all active:scale-95">
              Explore Our Pricing
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
