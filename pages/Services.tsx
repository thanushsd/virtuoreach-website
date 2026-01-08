import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2, ArrowRight, Zap, Target, Link } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const Services: React.FC = () => {
  return (
    <div className="pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-32"
        >
          <h1 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-none">
            Our Core <br />
            <span className="text-primary-500">Arsenal</span>.
          </h1>
          <p className="text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
            Proprietary growth mechanisms and technical excellence engineered to outperform competitors.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-24">
          {SERVICES.map((service, i) => (
            <motion.div 
              key={service.id} 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 items-center p-10 md:p-20 glass-panel rounded-[4rem] group hover:border-primary-500/20 transition-all duration-500`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 overflow-hidden rounded-[3rem] relative shadow-2xl h-full min-h-[400px]">
                <div className="absolute inset-0 bg-primary-500/10 mix-blend-overlay group-hover:bg-primary-500/0 transition-all z-10"></div>
                <img 
                  src={service.image || `https://picsum.photos/seed/${service.id}/1200/900`} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="w-20 h-20 bg-primary-500 rounded-3xl flex items-center justify-center text-white mb-10 group-hover:rotate-6 transition-transform shadow-lg shadow-primary-500/20">
                  <Zap size={40} />
                </div>
                <h2 className="text-2xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">{service.title}</h2>
                <p className="text-slate-400 text-md leading-relaxed mb-12 font-medium">
                  {service.description} We eliminate the guesswork by deploying data-backed strategies across your entire digital presence.
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-6 bg-slate-900/60 rounded-3xl border border-white/5 group-hover:bg-primary-500/5 group-hover:border-primary-500/10 transition-all">
                      <CheckCircle2 size={24} className="text-primary-500 shrink-0" />
                      <span className="text-base font-black text-slate-300 tracking-tight uppercase">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Deep Dive Guide Button */}
                
              </div>
            </motion.div>
          ))}
        </div>

        {/* VirtuoReach Edge */}
        <motion.div {...fadeInUp} className="mt-48 max-w-5xl mx-auto">
          <h3 className="text-5xl font-black text-center mb-24 tracking-tighter">The VirtuoReach Edge</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: 'Data-Backed Decisiveness', desc: 'We move beyond "gut feelings". Every pixel and campaign is validated by robust market analytics.' },
              { title: 'Technical Superiority', desc: 'Our developers aren\'t just coders; they are growth engineers building high-performance sales engines.' },
              { title: 'ROI-Obsessed Partnership', desc: 'We operate as an extension of your board, obsessing over the metrics that actually drive valuation.' },
              { title: 'Hyper-Fast Execution', desc: 'The market moves at lightspeed. We move faster. Iterate, optimize, and win daily.' }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 p-10 glass-panel rounded-[3rem] group hover:border-primary-500/40 transition-all duration-500"
              >
                <div className="shrink-0 w-14 h-14 bg-primary-500/10 text-primary-500 rounded-2xl flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-all shadow-md">
                  <Target size={28} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-4 tracking-tight">{item.title}</h4>
                  <p className="text-slate-400 text-lg leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
