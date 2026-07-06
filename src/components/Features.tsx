import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Sparkles, CalendarClock, Heart, Zap, MessageCircle } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

export default function Features() {
  const list = [
    {
      icon: <ChefHat className="w-6 h-6 text-brand-gold" />,
      title: 'Massa Artesanal',
      description: 'Nossa famosa "massa podre" que derrete na boca. Feita à mão com técnicas tradicionais de confeitaria para uma textura perfeita e leve.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-brand-gold" />,
      title: 'Ingredientes Selecionados',
      description: 'Apenas os melhores ingredientes entram na nossa cozinha: peitos de frango premium, catupiry original, requeijão de alta qualidade e camarões limpos.'
    },
    {
      icon: <CalendarClock className="w-6 h-6 text-brand-gold" />,
      title: 'Produção Sob Encomenda',
      description: 'Não trabalhamos com produtos congelados ou prontos. Suas empadas e empadões são assados especialmente para o seu pedido, garantindo o frescor máximo.'
    },
    {
      icon: <Heart className="w-6 h-6 text-brand-gold" />,
      title: 'Sabor Caseiro',
      description: 'Aquele tempero com gostinho de comida de vó. Amor, carinho e dedicação em cada receita, sem conservantes ou aromatizantes artificiais.'
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-gold" />,
      title: 'Entrega Rápida & Segura',
      description: 'Transportamos nossos produtos com embalagens térmicas e seguras para garantir que cheguem quentinhos, dourados e intactos na sua mesa.'
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-brand-gold" />,
      title: 'Atendimento pelo WhatsApp',
      description: 'Nada de robôs confusos. Seu pedido é confirmado diretamente por um atendente humano que te auxilia com qualquer dúvida ou personalização.'
    }
  ];

  return (
    <section id="diferenciais" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative golden corner details */}
      <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-brand-gold/15 rounded-tl-3xl mt-8 ml-8 pointer-events-none hidden md:block" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-brand-gold/15 rounded-br-3xl mb-8 mr-8 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <span className="block text-brand-gold font-display font-medium text-sm uppercase tracking-widest mb-2">Por que nos escolher?</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            Nossos Diferenciais Premium
          </h2>
          <OrnamentalDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {list.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-brand-beige/20 hover:bg-brand-dark rounded-2xl p-6 sm:p-8 border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
              id={`feature-card-${index}`}
            >
              {/* Icon Circular Ring */}
              <div className="w-12 h-12 rounded-xl bg-brand-beige border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 group-hover:border-brand-gold/50 transition-all duration-300">
                {item.icon}
              </div>

              <h3 className="font-display text-xl font-bold text-brand-dark group-hover:text-brand-gold mb-3 transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-sm text-brand-dark/70 group-hover:text-brand-beige/80 leading-relaxed transition-colors duration-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
