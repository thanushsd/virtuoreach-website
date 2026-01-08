
import React from 'react';
import { Target, Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-28 items-center mb-48">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h1 className="text-6xl md:text-8xl font-black mb-12 leading-[0.95] tracking-tighter">
              Fueled by <span className="text-primary-500">Impact</span>, <br />Built to Scale.
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              VirtuoReach was forged in the fire of high growth tech hubs, created to bridge the gap between creative vision and technical power. 
            </p>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              We aren't just an agency. We are a collective of strategists, engineers, and creatives who believe growth is a science. Our mission is clear: transform digital potential into market dominance.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-primary-500/20 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/about-team-new/1000/1200" 
              alt="Team collaborating" 
              className="rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </div>

        {/* Vision/Mission/Values with Orange Accents */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-48">
          {[
            { icon: Eye, title: 'Vision', content: 'Global catalysts for the digital era, turning disruptive ideas into the category leaders of tomorrow.', color: 'text-primary-400' },
            { icon: Target, title: 'Mission', content: 'Democratizing high-performance growth engineering for brands that demand nothing less than excellence.', color: 'text-orange-500' },
            { icon: Heart, title: 'Ethics', content: 'Radical honesty in reporting, absolute commitment to ROI, and a passion for engineering human-centric digital experiences.', color: 'text-amber-500' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-14 glass-panel rounded-[4rem] text-center border-b-[10px] border-b-primary-500/20 hover:border-b-primary-500 transition-all duration-700 group hover:-translate-y-4 shadow-2xl"
            >
              <div className={`mx-auto w-24 h-24 rounded-[2rem] bg-primary-500/10 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 ${item.color}`}>
                <item.icon size={44} />
              </div>
              <h3 className="text-4xl font-black mb-8 tracking-tighter uppercase">{item.title}</h3>
              <p className="text-slate-400 text-xl leading-relaxed font-medium">{item.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-black text-center mb-28 tracking-tighter">The Visionaries</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">
            {[
              { name: 'Vinuka S.', role: 'Founder & CEO', img: 'https://i.pravatar.cc/600?u=alex' },
              { name: 'Thanush D.', role: 'CTO', img: 'https://i.pravatar.cc/600?u=alex' },
              { name: 'Thanush D.', role: 'CTO', img: 'https://i.pravatar.cc/600?u=alex' },
              { name: 'Thanush D.', role: 'CTO', img: 'https://i.pravatar.cc/600?u=alex' }
              ].map((member, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-10 overflow-hidden rounded-[3rem] aspect-[4/5] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                     <div className="w-full py-4 glass-panel rounded-2xl text-white font-black text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                        View Profile
                     </div>
                  </div>
                </div>
                <h4 className="text-3xl font-black mb-2 tracking-tighter leading-none">{member.name}</h4>
                <p className="text-primary-500 text-sm font-black uppercase tracking-[0.2em]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
