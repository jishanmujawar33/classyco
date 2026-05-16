import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const INSTA_POSTS = [
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=2600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550246140-5119ae4790b8?q=80&w=2600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1549439602-43bbcb6d998a?q=80&w=2600&auto=format&fit=crop',
];

export default function SocialSection() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t-2 border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 gap-8">
          <div>
            <h2 className="heading-bold text-6xl md:text-8xl mb-4 text-white">SOCIAL <br /><span className="text-street-accent">ARCHIVE.</span></h2>
            <p className="text-white/40 font-medium uppercase tracking-widest text-xs">Stay updated with the latest drops and lifestyle.</p>
          </div>
          <a 
            href="https://instagram.com/__classyco.__" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-white text-black px-10 py-6 font-bold uppercase tracking-widest hover:bg-street-accent hover:text-white transition-all"
          >
            <Instagram size={20} /> @__classyco.__
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {INSTA_POSTS.map((img, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com/__classyco.__"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="aspect-square overflow-hidden relative group border-2 border-transparent hover:border-street-accent transition-all"
            >
              <img 
                src={img} 
                alt="Feed Post" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-street-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold uppercase tracking-widest text-[10px]">View Post</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
