import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { CartItem } from '../types';
import { LOGO_IMAGE } from '../data';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
}

export default function Header({ cart, onOpenCart }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/95 backdrop-blur-md shadow-lg border-b border-brand-gold/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-full border border-brand-gold overflow-hidden bg-brand-dark flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src={LOGO_IMAGE}
                alt="Empadão Du Bom Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="block font-display text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-brand-gold transition-colors duration-300">
                Empadão Du Bom
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-brand-gold/90 font-medium -mt-1">
                Gourmet & Artesanal
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            <button
              onClick={() => scrollToSection('catalogo')}
              className="text-brand-beige/90 hover:text-brand-gold transition-colors duration-200 font-medium text-sm cursor-pointer"
            >
              Cardápio
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-brand-beige/90 hover:text-brand-gold transition-colors duration-200 font-medium text-sm cursor-pointer"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('diferenciais')}
              className="text-brand-beige/90 hover:text-brand-gold transition-colors duration-200 font-medium text-sm cursor-pointer"
            >
              Diferenciais
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-brand-beige/90 hover:text-brand-gold transition-colors duration-200 font-medium text-sm cursor-pointer"
            >
              Contato
            </button>
          </nav>

          {/* Shopping Bag Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-brand-dark px-4 py-2 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id="header-cart-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Carrinho</span>
              {totalItems > 0 && (
                <span className="bg-brand-dark text-brand-gold text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-brand-gold/30">
                  {totalItems}
                </span>
              )}
              {totalPrice > 0 && (
                <span className="border-l border-brand-dark/20 pl-2 hidden md:inline">
                  R$ {totalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-brand-beige hover:text-brand-gold focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-dark/95 backdrop-blur-md border-b border-brand-gold/20 shadow-xl overflow-hidden py-4 px-6 flex flex-col gap-4 animate-fadeIn" id="mobile-menu-drawer">
          <button
            onClick={() => scrollToSection('catalogo')}
            className="text-left py-2 text-brand-beige hover:text-brand-gold transition-colors duration-200 font-medium"
          >
            Cardápio
          </button>
          <button
            onClick={() => scrollToSection('como-funciona')}
            className="text-left py-2 text-brand-beige hover:text-brand-gold transition-colors duration-200 font-medium"
          >
            Como Funciona
          </button>
          <button
            onClick={() => scrollToSection('diferenciais')}
            className="text-left py-2 text-brand-beige hover:text-brand-gold transition-colors duration-200 font-medium"
          >
            Diferenciais
          </button>
          <button
            onClick={() => scrollToSection('contato')}
            className="text-left py-2 text-brand-beige hover:text-brand-gold transition-colors duration-200 font-medium"
          >
            Contato
          </button>
        </div>
      )}
    </header>
  );
}
