import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Zap,
  TrendingUp,
  BarChart3,
  Users,
  Globe,
  Cpu,
  Code,
  Palette
} from 'lucide-react';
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
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-glow pointer-events-none opacity-40" />

      {/* HERO */}
      <section className="pt-40 pb-20 max-sm:pt-28 max-sm:pb-14 px-6 max-sm:px-4">
        <div className="max-w-7xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-bold text-primary-400 mb-10 max-sm:mb-6 tracking-widest uppercase"
          >
            <Zap size={14} className="animate-pulse" />
            <span>Digital Growth Experts</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              text-6xl md:text-8xl
              max-sm:text-4xl
              font-black tracking-tight mb-8 max-sm:mb-6 leading-[1.05]
            "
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
            className="
              text-lg md:text-2xl
              max-sm:text-base
              text-slate-400 max-w-3xl mx-auto mb-12 max-sm:mb-8 leading-relaxed
            "
          >
            We don't just market products; we engineer ecosystems for hyper growth.
            The tech first digital agency for ambitious founders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 max-sm:gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="
                px-10 py-5
                max-sm:px-8 max-sm:py-4
                bg-primary-500 hover:bg-primary-600 text-white rounded-full
                font-black text-lg max-sm:text-base
                transition-all shadow-2xl shadow-primary-500/30
                flex items-center justify-center gap-2 group active:scale-95
              "
            >
              Start Free Audit
              <ArrowUpRight size={22} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <button
              className="
                px-10 py-5
                max-sm:px-8 max-sm:py-4
                glass-panel hover:bg-white/10 text-white rounded-full
                font-black text-lg max-sm:text-base
                transition-all flex items-center justify-center gap-3
                border border-white/10 active:scale-95 group
              "
            >
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play size={14} fill="white" className="ml-1" />
              </div>
              See Our Work
            </button>
          </motion.div>

          {/* STATS */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="
              mt-28 max-sm:mt-16
              grid grid-cols-2 md:grid-cols-4
              gap-12 max-sm:gap-8
              py-12 max-sm:py-8
              border-y border-white/5
            "
          >
            {[
              { label: 'Completed Digital Projects', value: '15+', icon: TrendingUp },
              { label: 'Average ROI for Active Clients', value: '3–5×', icon: BarChart3 },
              { label: 'Client Retention', value: '98%', icon: Users },
              { label: 'Founder-Led Delivery', value: '100%', icon: Globe },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="text-center group">
                <div className="inline-flex p-3 max-sm:p-2 rounded-2xl bg-primary-500/5 text-primary-500 mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon size={22} />
                </div>
                <div className="text-4xl md:text-5xl max-sm:text-3xl font-black mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest max-sm:text-[10px]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 max-sm:py-16 px-6 max-sm:px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-20 max-sm:mb-12">
            <h2 className="text-4xl md:text-6xl max-sm:text-3xl font-black mb-6 tracking-tighter">
              The Growth Arsenal
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-sm:gap-6"
          >
            {SERVICES.map(service => {
              const Icon = getIcon(service.id);
              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  className="
                    group glass-panel
                    p-10 max-sm:p-6
                    rounded-[3rem]
                    hover:border-primary-500/40
                    transition-all duration-500 hover:-translate-y-3
                    flex flex-col h-full shadow-lg
                  "
                >
                  <div className="w-16 h-16 max-sm:w-14 max-sm:h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center text-primary-500 mb-10 max-sm:mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-2xl max-sm:text-lg font-black mb-4 uppercase">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 text-base max-sm:text-sm mb-10 max-sm:mb-6 flex-grow">
                    {service.description}
                  </p>

                  <ul className="space-y-4 max-sm:space-y-3">
                    {service.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-xs font-black uppercase">
                        <CheckCircle2 size={14} className="text-primary-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* DIGITAL MASTERPIECES */}
      <section className="py-24 max-sm:py-16 px-6 max-sm:px-4 bg-slate-950/40">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-20 max-sm:mb-12">
            <h2 className="text-4xl md:text-6xl max-sm:text-3xl font-black mb-6 tracking-tighter">
              Digital Masterpieces
            </h2>
            <p className="text-xl max-sm:text-base text-slate-400">
              Where data meets design. Explore our latest success stories.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-sm:gap-8 lg:gap-20">
            {PROJECTS.slice(0, 2).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`group relative rounded-[3rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] bg-slate-900 border border-white/5 ${i === 1 ? 'md:mt-24 max-sm:mt-6' : ''}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-10 sm:p-14 max-sm:p-6">
                  <div className="inline-block self-start px-3 py-1 bg-primary-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md mb-6 shadow-lg shadow-primary-500/30">
                    {project.category}
                  </div>
                  <h3 className="text-4xl max-sm:text-2xl font-black mb-5 group-hover:text-primary-400 transition-colors tracking-tighter leading-none">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-lg max-sm:text-sm mb-10 max-sm:mb-6 line-clamp-2 max-w-lg leading-relaxed font-medium">
                    {project.description}
                  </p>
                  {project.link?.startsWith('http') ? (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 text-white font-black text-sm max-sm:text-xs uppercase tracking-widest hover:text-primary-400 transition-all group/btn border-b border-transparent hover:border-primary-400 self-start pb-1"
  >
    {project.buttonText || 'See Success Story'}
    <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
  </a>
) : (
  <Link
    to={project.link || '#'}
    className="flex items-center gap-3 text-white font-black text-sm max-sm:text-xs uppercase tracking-widest hover:text-primary-400 transition-all group/btn border-b border-transparent hover:border-primary-400 self-start pb-1"
  >
    {project.buttonText || 'See Success Story'}
    <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
  </Link>
)}

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 max-sm:py-8 px-6 max-sm:px-4 mb-12 max-sm:mb-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto rounded-[4rem] max-sm:rounded-3xl p-16 md:p-28 max-sm:p-8 bg-gradient-to-br from-primary-600 to-orange-900 text-center"
        >
          <h2 className="text-5xl md:text-7xl max-sm:text-3xl font-black mb-10 max-sm:mb-6">
            Accelerate Your Market Dominance
          </h2>
          <p className="text-white/90 mb-14 max-sm:mb-6 text-xl max-sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Join 100+ brands disrupting their industries with VirtuoReach.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <Link
              to="https://cal.com/virtuo-reach-7ebbhc/free-strategy-call"
              className="px-14 py-6 max-sm:px-8 max-sm:py-4 bg-white text-slate-900 rounded-full font-black text-xl max-sm:text-base flex items-center justify-center gap-3 active:scale-95"
            >
              Book Strategy Session <ArrowUpRight size={24} />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;
