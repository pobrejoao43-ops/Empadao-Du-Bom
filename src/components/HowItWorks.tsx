import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Eye, MessageSquare, Truck } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

export default function HowItWorks() {
  const steps = [
    {
      icon: <ShoppingBag className="w-8 h-8 text-brand-gold" />,
      title: '1. Escolha seus produtos',
      description: 'Navegue pelas nossas categorias premium de empadas e empadões e monte seu carrinho com os seus sabores favoritos.'
    },
    {
      icon: <Eye className="w-8 h-8 text-brand-gold" />,
      title: '2. Revise seu pedido',
      description: 'Confira todas as quantidades e itens escolhidos. No caso das empadas de 130g, lembre-se de fechar caixas de 9 unidades.'
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-brand-gold" />,
      title: '3. Finalize pelo WhatsApp',
      description: 'Ao confirmar seu pedido, você será redirecionado para o nosso WhatsApp com a mensagem pronta de forma automática.'
    },
    {
      icon: <Truck className="w-8 h-8 text-brand-gold" />,
      title: '4. Receba ou Retire',
      description: 'Finalize os detalhes de entrega ou retirada e agende o melhor horário para saborear suas empadas quentinhas.'
    }
  ];

  return (
    <section id="como-funciona" className="py-20 bg-brand-beige/50 border-t border-brand-gold/10 relative overflow-hidden">
      {/* Background soft design accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <span className="block text-brand-gold font-display font-medium text-sm uppercase tracking-widest mb-2">Simples & Prático</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            Como Funciona o Delivery
          </h2>
          <OrnamentalDivider />
        </div>

        {/* Desktop timeline line */}
        <div className="relative mt-12">
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[1px] bg-brand-gold/20 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative bg-white rounded-2xl p-6 shadow-sm border border-brand-gold/10 flex flex-col items-center text-center group hover:shadow-md hover:border-brand-gold/30 transition-all duration-300 z-10"
                id={`step-card-${index}`}
              >
                {/* Number badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-dark text-brand-gold font-display font-bold text-sm rounded-full flex items-center justify-center border border-brand-gold/30 shadow-md">
                  0{index + 1}
                </div>

                {/* Icon Container */}
                <div className="w-16 h-16 rounded-full bg-brand-beige border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-dark transition-all duration-300">
                  <div className="group-hover:text-brand-gold transition-colors duration-300">
                    {step.icon}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-brand-dark mb-2 group-hover:text-brand-medium transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-dark/70 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
