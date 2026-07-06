import React from 'react';
import { Instagram, Phone, MapPin, Calendar, Clock, ArrowUp, Sparkles } from 'lucide-react';
import { LOGO_IMAGE } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer id="contato" className="bg-brand-dark text-white pt-16 pb-8 border-t-2 border-brand-gold/30 relative">
      {/* Decorative top wave/flourish */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[1px] bg-brand-gold text-brand-dark px-4 py-1 rounded-b-lg text-[10px] font-bold uppercase tracking-widest border-x border-b border-brand-gold/40 flex items-center gap-1">
        <Sparkles className="w-3 h-3 animate-pulse" /> Empadão Du Bom <Sparkles className="w-3 h-3 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-brand-gold/10">
          {/* Brand/About Col */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-brand-gold overflow-hidden bg-brand-medium">
                <img
                  src={LOGO_IMAGE}
                  alt="Empadão Du Bom"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-white">Empadão Du Bom</h4>
                <p className="text-xs text-brand-gold uppercase tracking-wider font-semibold -mt-1">Massa que derrete na boca</p>
              </div>
            </div>
            <p className="text-sm text-brand-beige/80 max-w-sm leading-relaxed">
              Tradição e sabor caseiro em cada fatia. Produzimos empadas e empadões gourmet com recheios fartos e ingredientes selecionados sob rigorosa encomenda.
            </p>
          </div>

          {/* Core Info Col */}
          <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
            <h4 className="font-display text-lg font-bold text-brand-gold border-b border-brand-gold/20 pb-1.5 w-full md:w-auto">
              Encomendas & Delivery
            </h4>
            <div className="space-y-3 text-sm text-brand-beige/80">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Calendar className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Pedidos somente sob encomenda</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Consulte nossos dias de entrega</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>São José - SC (Grande Florianópolis)</span>
              </div>
            </div>
          </div>

          {/* Socials / Contact Col */}
          <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
            <h4 className="font-display text-lg font-bold text-brand-gold border-b border-brand-gold/20 pb-1.5 w-full md:w-auto">
              Redes & Contato
            </h4>
            <div className="space-y-3 w-full">
              {/* Instagram link */}
              <a
                href="https://instagram.com/empadaodobom.oficial"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2.5 group text-sm text-brand-beige hover:text-brand-gold transition duration-200"
                id="footer-instagram-link"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 border border-brand-gold/10 flex items-center justify-center group-hover:bg-brand-gold/10 group-hover:border-brand-gold transition-colors">
                  <Instagram className="w-4 h-4 text-brand-gold" />
                </div>
                <span className="font-medium">@empadaodobom.oficial</span>
              </a>

              {/* WhatsApp phone */}
              <a
                href="https://wa.me/5535991074884"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2.5 group text-sm text-brand-beige hover:text-brand-gold transition duration-200"
                id="footer-whatsapp-link"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 border border-brand-gold/10 flex items-center justify-center group-hover:bg-brand-gold/10 group-hover:border-brand-gold transition-colors">
                  <Phone className="w-4 h-4 text-brand-gold" />
                </div>
                <span className="font-medium">(35) 99107-4884</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright and Scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-beige/60">
          <p>© {new Date().getFullYear()} Empadão Du Bom. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="italic">Feito com carinho para você</span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark hover:bg-white hover:text-brand-dark flex items-center justify-center transition-all shadow-md hover:shadow-brand-gold/20 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id="footer-scroll-top-btn"
              title="Voltar ao topo"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
