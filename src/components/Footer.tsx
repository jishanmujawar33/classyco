import { Instagram, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

import Logo from './Logo';

export default function Footer() {
  return (
    <footer id="contact" className="pt-32 pb-12 bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-2">
            <a href="/" className="mb-8 block select-none">
              <Logo />
            </a>
            <p className="text-white/40 max-w-sm mb-8 font-medium leading-tight">
              Curated menswear for the next generation. Quality oversized fits, premium fabrics, and pure street culture in Kandivali East.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/__classyco.__" target="_blank" rel="noopener noreferrer" className="p-4 bg-boutique-black text-white hover:bg-street-accent transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 opacity-40">Navigate</h4>
            <ul className="space-y-4">
              <li><a href="#lookbook" className="text-sm hover:opacity-50 transition-opacity flex items-center gap-1">Lookbook <ArrowUpRight size={12} /></a></li>
              <li><a href="#tees" className="text-sm text-street-accent font-bold hover:opacity-50 transition-opacity flex items-center gap-1">Tees <ArrowUpRight size={12} /></a></li>
              <li><a href="#store" className="text-sm hover:opacity-50 transition-opacity flex items-center gap-1">Boutique <ArrowUpRight size={12} /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 opacity-40">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-boutique-black/60 font-medium">
                <Phone size={14} /> +91 77384 99923
              </li>
              <li className="flex items-center gap-3 text-sm text-boutique-black/60 font-medium">
                <Mail size={14} /> contact@classyco.in
              </li>
              <li className="flex items-start gap-3 text-sm text-boutique-black/60 font-medium">
                <MapPin size={14} className="flex-shrink-0 mt-1" /> 
                Shop 320, Hanuman Nagar, Kandivali East
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-boutique-black/5 flex flex-col md:flex-row justify-between gap-6">
          <p className="text-[10px] tracking-widest text-boutique-black/40 uppercase">© 2024 Classyco Menswear. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] tracking-widest text-boutique-black/40 uppercase hover:text-boutique-black">Privacy Policy</a>
            <a href="#" className="text-[10px] tracking-widest text-boutique-black/40 uppercase hover:text-boutique-black">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
