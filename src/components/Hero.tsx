import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { HERO_LOGO_IMAGE } from '../data';

export default function Hero() {
  const scrollToCatalog = () => {
    const element = document.getElementById('catalogo');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden py-24 sm:py-32">
      {/* Background Image Overlay with blur and dark vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/empadao_grande_1783129423911.jpg"
          alt="Empadão de fundo"
          className="w-full h-full object-cover object-center opacity-30 filter blur-sm scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/95 via-brand-dark/85 to-brand-dark/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#4A2205_95%)]" />
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 pointer-events-none hidden md:flex justify-between items-center z-10">
        <div className="w-16 h-16 border-l-2 border-t-2 border-brand-gold/30 rounded-tl-xl ml-4" />
        <div className="w-16 h-16 border-r-2 border-t-2 border-brand-gold/30 rounded-tr-xl mr-4" />
      </div>
      <div className="absolute bottom-16 left-4 right-4 pointer-events-none hidden md:flex justify-between items-center z-10">
        <div className="w-16 h-16 border-l-2 border-b-2 border-brand-gold/30 rounded-bl-xl ml-4" />
        <div className="w-16 h-16 border-r-2 border-b-2 border-brand-gold/30 rounded-br-xl mr-4" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center">
        {/* Animated Brand Logo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mb-6"
        >
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-brand-gold via-brand-gold/60 to-brand-gold opacity-75 blur-sm animate-pulse" />
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-brand-gold overflow-hidden bg-brand-dark shadow-2xl">
            <img
              src={HERO_LOGO_IMAGE}
              alt="Empadão Du Bom Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Small gourmet tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-widest font-semibold mb-6"
        >
          <span>✨</span> Produção 100% Artesanal Sob Encomenda <span>✨</span>
        </motion.div>

        {/* Big Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-none mb-4"
        >
          Empadão Du Bom
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="font-display text-xl sm:text-2xl md:text-3xl text-brand-gold font-light italic mb-10"
        >
          "Massa que derrete na boca."
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          <button
            onClick={scrollToCatalog}
            className="group flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-brand-dark px-8 py-4 rounded-full font-bold text-base shadow-xl hover:shadow-brand-gold/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            id="hero-order-btn"
          >
            Fazer Pedido
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToCatalog}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7, y: [0, 8, 0] }}
          transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
          className="mt-12 flex flex-col items-center gap-1 text-brand-beige/60 hover:text-brand-gold transition-colors focus:outline-none cursor-pointer"
          id="scroll-indicator"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Ver Cardápio</span>
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
}
