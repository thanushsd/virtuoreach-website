
import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-primary-500/5 blur-[150px] rounded-full -mb-[20rem] -mr-[20rem] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <svg width="28" height="28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 30C20 24.4772 24.4772 20 30 20H70C75.5228 20 80 24.4772 80 30V45C80 50.5228 75.5228 55 70 55H50L80 80H60L35 55H30C24.4772 55 20 50.5228 20 45V30Z" fill="#f97316"/>
              </svg>
              <span className="text-2xl font-black tracking-tighter uppercase">VirtuoReach</span>
            </Link>
            <p className="text-slate-400 text-base leading-relaxed mb-8 font-medium">
              The high-performance digital laboratory where ambitious brands are engineered for market dominance.
            </p>
            <div className="flex gap-5">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 flex items-center justify-center rounded-2xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-primary-500 hover:bg-primary-500/10 transition-all shadow-md">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black mb-8 text-white uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-5 text-sm font-bold uppercase tracking-tight">
              <li><Link to="/about" className="text-slate-400 hover:text-primary-400 transition-colors">The Vision</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-primary-400 transition-colors">The Arsenal</Link></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Case Repository</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 text-white uppercase tracking-widest text-xs">Capabilities</h4>
            <ul className="space-y-5 text-sm font-bold uppercase tracking-tight">
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Growth Engineering</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Technical SEO</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Platform Build</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Creative Ops</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 text-white uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6 font-medium">Get priority insights on market disruption.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="INTEL@DOMAIN.COM"
                className="bg-slate-900 border border-white/10 rounded-l-2xl px-5 py-4 w-full focus:outline-none focus:border-primary-500 text-xs font-bold uppercase"
              />
              <button className="bg-primary-500 hover:bg-primary-600 px-5 rounded-r-2xl flex items-center justify-center transition-colors shadow-lg shadow-primary-500/20">
                <ArrowRight size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
          <p>© 2024 VirtuoReach Global Operations.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Intelligence</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
