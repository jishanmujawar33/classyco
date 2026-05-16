import { motion } from 'motion/react';

const LOOKS = [
  {
    id: 1,
    title: 'Boxy Heavy Tee',
    description: '280 GSM premium cotton with a perfect relaxed drape.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2600&auto=format&fit=crop',
    tag: 'OVERSIZED'
  },
  {
    id: 2,
    title: 'Cargo Staples',
    description: 'Utility meets comfort. Engineered for the street.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2680&auto=format&fit=crop',
    tag: 'DROPS'
  },
  {
    id: 3,
    title: 'Graphic Archive',
    description: 'Bold statements and curated graphic narratives.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2670&auto=format&fit=crop',
    tag: 'LIMITED'
  }
];

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-32 bg-black overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="heading-bold text-6xl md:text-8xl mb-8 text-white">THE <br /><span className="text-street-accent">COLLECTION.</span></h2>
            <p className="text-white/40 font-medium text-lg leading-tight">
              Bridging the gap between luxury and the street. Our latest drop features heavy fabrics, boxy silhouettes, and the specific fits you've seen on the feed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LOOKS.map((look, index) => (
            <motion.div 
              key={look.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8 border-2 border-white/5 group-hover:border-street-accent transition-all duration-300">
                <img 
                  src={look.image} 
                  alt={look.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-0 right-0 bg-street-accent text-white px-4 py-2 text-[10px] tracking-widest font-bold uppercase">
                  {look.tag}
                </div>
              </div>
              <h3 className="text-2xl font-serif font-extrabold uppercase tracking-tighter mb-2 italic text-white">{look.title}</h3>
              <p className="text-sm text-white/40 font-medium">{look.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
