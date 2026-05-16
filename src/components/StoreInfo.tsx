import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function StoreInfo() {
  return (
    <section id="store" className="py-32 bg-black text-white overflow-hidden relative border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-12 opacity-10 hidden lg:block">
        <h3 className="heading-bold text-[180px]">MUMBAI</h3>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-bold text-6xl md:text-8xl mb-8 leading-none">THE <br /><span className="text-street-accent">BASE.</span></h2>
            <p className="text-white/60 mb-12 text-xl font-medium max-w-md leading-tight">
              Located in the heart of Kandivali East. Come through to check the fits, feel the fabrics, and secure the latest drops in person.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-white/10 pt-12">
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-2 text-street-accent">
                  <MapPin size={16} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Location</span>
                </div>
                <p className="font-bold text-lg leading-tight">Shop No. 320, Hanuman Nagar, Akurli Road, Kandivali (East), Mumbai-400101</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-2 text-street-accent">
                  <Clock size={16} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Hours</span>
                </div>
                <p className="font-bold text-lg leading-tight">11:00 AM — 09:30 PM <br />Mon — Sat</p>
              </div>
            </div>

            <motion.a 
              href="https://maps.app.goo.gl/3yRUKf9kQY8jVnQv5"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 10 }}
              className="mt-16 inline-flex items-center gap-4 bg-street-accent text-white px-12 py-6 font-bold text-sm tracking-widest uppercase transition-all"
            >
              Get Directions <Navigation size={18} />
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square border-[20px] border-white/5 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1525562223957-42298774f1bc?q=80&w=2670&auto=format&fit=crop" 
                alt="Store Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 bg-street-accent p-12 hidden xl:block shadow-2xl">
              <p className="text-white font-serif font-extrabold text-5xl uppercase italic leading-none">TIMELESS <br />STYLE.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
