import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[750px] flex items-center overflow-hidden bg-black pt-20 text-white">
      {/* Background Text Decor */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 hidden lg:block overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="marquee-text opacity-10"
        >
          STREETWEAR — OVERSIZED — THE DROP — CLASSYCO — 
          STREETWEAR — OVERSIZED — THE DROP — CLASSYCO — 
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-12">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block bg-street-accent text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            New Season Drop
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="heading-bold text-[80px] md:text-[120px] mb-8 text-white"
          >
            URBAN <br />
            <span className="text-street-accent">BAGGY.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-white/50 mb-10 max-w-md font-medium leading-tight"
          >
            Premium oversized fits, heavy hoodies, and streetwear essentials. Curated for the next generation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="button-primary">Shop The Drop</button>
            <button className="button-outline">Store In Kandivali</button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 border-[12px] border-white aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2666&auto=format&fit=crop" 
              alt="Oversized Streetwear"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Element */}
          <div className="absolute -bottom-6 -left-6 z-20 bg-street-accent text-white p-8 font-serif font-extrabold text-3xl italic">
            GEN-Z <br />APPROVED
          </div>
        </motion.div>
      </div>

      {/* Mobile Scroll Indicator */}
      <div className="absolute bottom-10 right-6 md:right-12">
        <p className="text-[10px] font-bold uppercase tracking-widest vertical-rl rotate-180">Scroll to Explore</p>
      </div>
    </section>
  );
}
