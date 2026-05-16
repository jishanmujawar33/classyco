import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const TEES = [
  {
    id: 1,
    name: 'Boss Signature Oversized',
    brand: 'Hugo Boss',
    price: '₹1,499',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800',
    color: 'bg-purple-900/40' // Matches the purple tee in your image
  },
  {
    id: 2,
    name: 'CK Linear Block Tee',
    brand: 'Calvin Klein',
    price: '₹1,599',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7ec2c?auto=format&fit=crop&q=80&w=800',
    color: 'bg-zinc-800' // Matches the white CK tee
  },
  {
    id: 3,
    name: 'Adidas Camo Trefoil',
    brand: 'Adidas',
    price: '₹1,299',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
    color: 'bg-red-900/40' // Matches the red Adidas tee
  },
  {
    id: 4,
    name: 'Puma Slate Performance',
    brand: 'Puma',
    price: '₹1,199',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    color: 'bg-slate-900' // Matches the blue/grey Puma tee
  },
  {
    id: 5,
    name: 'Desert Storm Oversized',
    brand: 'Puma',
    price: '₹1,199',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    color: 'bg-amber-900/20' // Matches the tan Puma tee
  },
  {
    id: 6,
    name: 'Classyco Custom Graphics',
    brand: 'Classyco Originals',
    price: '₹1,799',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    color: 'bg-zinc-900' // Matches the graphic print shirt
  }
];

export default function TeesCollection() {
  return (
    <section id="tees" className="py-32 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[10px] font-black tracking-[0.5em] uppercase text-street-accent mb-4 block"
            >
              The Tray Drop // 2024
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-block uppercase tracking-tighter leading-[0.8] mb-6 text-white"
            >
              New Arrivals <br/>Tees Look
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/40 font-medium leading-tight translate-x-1"
            >
              Heavy fabric, perfect drops. Curated from the world's most iconic streetwear brands. Freshly stocked in Kandivali.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-col items-end"
          >
            <div className="text-[11px] font-black tracking-[0.2em] mb-4 opacity-30 text-white">LIMITED DROP</div>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center animate-bounce">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {TEES.map((tee, index) => (
            <motion.div
              key={tee.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-[3/4] overflow-hidden mb-6 border border-white/5 ${tee.color}`}>
                <img 
                  src={tee.image} 
                  alt={tee.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-black text-[9px] font-black tracking-widest px-3 py-1 uppercase">
                    {tee.brand}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-black/90">
                  <button className="w-full bg-white text-black py-4 font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2">
                    RESERVE IN-STORE <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-tight mb-1 text-white">{tee.name}</h3>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Premium Fit</p>
                </div>
                <span className="text-lg font-block text-white">{tee.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 border-t border-white/10 flex flex-col md:flex-row items-center justify-between py-8 gap-8">
          <div className="text-[12px] font-black tracking-[0.4em] uppercase text-white/40">In-Store Exclusives Only</div>
          <div className="flex gap-4">
            <span className="px-4 py-2 border border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60">Heavy Weight</span>
            <span className="px-4 py-2 border border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60">Relaxed Fit</span>
            <span className="px-4 py-2 border border-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60">House Drops</span>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] group text-white"
          >
            SEE ALL DROPS <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-street-accent" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
