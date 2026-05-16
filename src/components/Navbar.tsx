import { motion } from 'motion/react';
import { Menu, X, Instagram } from 'lucide-react';
import { useState } from 'react';

import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex-1 flex items-center space-x-12 hidden lg:flex">
          <a href="#lookbook" className="nav-link">Lookbook</a>
          <a href="#tees" className="nav-link text-street-accent font-black">Tees</a>
          <a href="#store" className="nav-link">The Store</a>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-shrink-0"
        >
          <a href="/"><Logo /></a>
        </motion.div>

        <div className="flex-1 flex items-center justify-end space-x-12 hidden lg:flex">
          <a href="https://instagram.com/__classyco.__" target="_blank" rel="noopener noreferrer" className="nav-link flex items-center gap-2">
            <Instagram size={14} /> IG
          </a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden bg-black border-b border-white/10 overflow-hidden"
        >
          <div className="px-6 py-12 flex flex-col space-y-8">
            <a href="#lookbook" onClick={() => setIsOpen(false)} className="heading-bold text-4xl text-white">Lookbook</a>
            <a href="#tees" onClick={() => setIsOpen(false)} className="heading-bold text-4xl text-street-accent">Tees Collection</a>
            <a href="#store" onClick={() => setIsOpen(false)} className="heading-bold text-4xl text-white">The Store</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="heading-bold text-4xl text-white">Contact</a>
            <a href="https://instagram.com/__classyco.__" target="_blank" rel="noopener noreferrer" className="nav-link text-lg flex items-center gap-2 text-white">
              <Instagram size={20} /> @__classyco.__
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
