import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
import { Product, CartItem } from '../types';
import { CATEGORIES, PRODUCTS } from '../data';
import OrnamentalDivider from './OrnamentalDivider';

interface CatalogProps {
  cart: CartItem[];
  onAddToCart: (product: Product, quantity: number) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export default function Catalog({ cart, onAddToCart, onUpdateQuantity }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [localQuantities, setLocalQuantities] = useState<{ [key: string]: number }>({});

  // Get current quantity of a product in the cart
  const getCartQuantity = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Handle local card quantity changes before adding
  const handleLocalChange = (productId: string, amount: number) => {
    const current = localQuantities[productId] || 1;
    const next = Math.max(1, current + amount);
    setLocalQuantities({ ...localQuantities, [productId]: next });
  };

  const getLocalQuantity = (productId: string) => {
    return localQuantities[productId] || 1;
  };

  // Total empadas (130g) in cart
  const empadasInCart = cart
    .filter(item => item.product.category === 'empadas')
    .reduce((sum, item) => sum + item.quantity, 0);

  const empadaBoxStatus = () => {
    const remainder = empadasInCart % 9;
    if (empadasInCart === 0) {
      return {
        complete: false,
        boxes: 0,
        missing: 9,
        progress: 0,
        text: 'Sua caixa de empadas está vazia. Adicione 9 empadas (misture os sabores como quiser!) para formar uma caixa.'
      };
    }
    if (remainder === 0) {
      const boxes = empadasInCart / 9;
      return {
        complete: true,
        boxes,
        missing: 0,
        progress: 100,
        text: `Excelente! Você montou com sucesso ${boxes} caixa${boxes > 1 ? 's' : ''} de empadas completa${boxes > 1 ? 's' : 'a'} (${empadasInCart} unidades).`
      };
    } else {
      const currentBox = Math.floor(empadasInCart / 9) + 1;
      const missing = 9 - remainder;
      const progress = (remainder / 9) * 100;
      return {
        complete: false,
        boxes: currentBox - 1,
        missing,
        progress,
        text: `Você tem ${empadasInCart} empada${empadasInCart > 1 ? 's' : ''} no carrinho (Caixa #${currentBox} está ${remainder}/9 cheia). Adicione mais ${missing} empada${missing > 1 ? 's' : ''} para completar a caixa!`
      };
    }
  };

  const boxInfo = empadaBoxStatus();

  return (
    <section id="catalogo" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Title Header */}
      <div className="text-center mb-12">
        <span className="block text-brand-gold font-display font-medium text-sm uppercase tracking-widest mb-2">Nosso Cardápio</span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">
          Escolha suas Delícias
        </h2>
        <OrnamentalDivider />
        <p className="max-w-2xl mx-auto text-brand-dark/70 text-base">
          Feitos diariamente com receitas de família, massa leve e recheios super cremosos. Encomende agora e receba em casa!
        </p>
      </div>

      {/* Category Tab Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-12" id="catalog-category-tabs">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer border ${
            activeCategory === 'all'
              ? 'bg-brand-dark text-brand-gold border-brand-gold shadow-md'
              : 'bg-white text-brand-dark border-brand-gold/20 hover:border-brand-gold/60 hover:bg-brand-beige/25'
          }`}
        >
          ✨ Mostrar Tudo
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer border ${
              activeCategory === cat.id
                ? 'bg-brand-dark text-brand-gold border-brand-gold shadow-md'
                : 'bg-white text-brand-dark border-brand-gold/20 hover:border-brand-gold/60 hover:bg-brand-beige/25'
            }`}
          >
            {cat.title} ({cat.weightInfo})
          </button>
        ))}
      </div>

      {/* Mix & Match Box Tracker for Empadas */}
      <AnimatePresence>
        {(activeCategory === 'all' || activeCategory === 'empadas') && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-12 bg-gradient-to-r from-brand-dark to-brand-medium text-white rounded-2xl p-6 sm:p-8 shadow-md border border-brand-gold/30 relative overflow-hidden"
            id="empada-box-tracker"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full filter blur-2xl pointer-events-none" />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-brand-gold text-xs uppercase tracking-widest font-bold mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Montador de Caixas de Empada (130g)</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-3 text-brand-beige">
                  Apenas caixas com 9 unidades
                </h3>
                <p className="text-sm text-brand-beige/80 max-w-xl leading-relaxed">
                  Para podermos assar com o carinho necessário, as empadinhas de 130g são vendidas exclusivamente em lotes de 9. O melhor? <b>Você pode escolher e misturar os sabores como preferir!</b>
                </p>
              </div>

              {/* Progress visualizer */}
              <div className="w-full md:w-80 bg-brand-dark/50 border border-brand-gold/20 p-5 rounded-xl flex flex-col justify-center">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold uppercase text-brand-gold">Progresso da Caixa</span>
                  <span className="text-sm font-bold font-display text-white">
                    {empadasInCart} / {Math.max(9, Math.ceil((empadasInCart + 1) / 9) * 9)} un.
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-brand-dark h-3 rounded-full overflow-hidden border border-brand-gold/10 mb-3">
                  <div
                    className="bg-brand-gold h-full rounded-full transition-all duration-500"
                    style={{ width: `${boxInfo.progress}%` }}
                  />
                </div>
                <p className="text-[12px] leading-tight text-brand-beige/95">
                  {boxInfo.complete ? (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                      {boxInfo.text}
                    </span>
                  ) : (
                    <span>{boxInfo.text}</span>
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Catalog Render Stacked by Categories */}
      <div className="space-y-16" id="catalog-products-list">
        {CATEGORIES.map(category => {
          // Filter products for this category
          const categoryProducts = PRODUCTS.filter(p => p.category === category.id);
          
          // Check if category is active
          if (activeCategory !== 'all' && activeCategory !== category.id) {
            return null;
          }

          return (
            <div key={category.id} className="scroll-mt-24" id={`category-block-${category.id}`}>
              {/* Category Header */}
              <div className="border-b border-brand-gold/20 pb-4 mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-dark">
                    {category.title}
                  </h3>
                  {category.id === 'empadas' && (
                    <p className="text-brand-gold font-semibold text-sm mt-1 flex items-center gap-1.5 animate-pulse">
                      <span>⚠️</span> Apenas caixas com 9 unidades!
                    </p>
                  )}
                </div>
                <span className="bg-brand-gold/15 text-brand-medium text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-brand-gold/30">
                  Peso Médio: {category.weightInfo}
                </span>
              </div>
              
              {category.subtitle && (
                <p className="text-sm text-brand-dark/70 -mt-6 mb-8 max-w-2xl italic">
                  {category.subtitle}
                </p>
              )}

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryProducts.map(product => {
                  const cartQty = getCartQuantity(product.id);
                  const isAdded = cartQty > 0;
                  const localQty = getLocalQuantity(product.id);

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5 }}
                      className="bg-white rounded-2xl border border-brand-gold/10 shadow-sm hover:shadow-md hover:border-brand-gold/30 overflow-hidden flex flex-col group transition-all duration-300"
                      id={`product-card-${product.id}`}
                    >
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden bg-brand-beige/30">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-brand-dark/85 backdrop-blur-sm border border-brand-gold/30 text-brand-gold text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                          {product.weight}
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h4 className="font-display text-lg font-bold text-brand-dark group-hover:text-brand-medium transition-colors mb-2 line-clamp-1">
                          {product.name}
                        </h4>
                        
                        <p className="text-xs text-brand-dark/70 mb-4 line-clamp-2 leading-relaxed flex-grow">
                          {product.description}
                        </p>

                        <div className="mt-auto">
                          {/* Price Display */}
                          <div className="flex items-baseline justify-between mb-4 border-b border-brand-beige/60 pb-3">
                            <span className="text-xs text-brand-dark/50 font-medium">Preço:</span>
                            <span className="font-display text-xl font-extrabold text-brand-medium">
                              R$ {product.price.toFixed(2).replace('.', ',')}
                              {product.category === 'empadas' && (
                                <span className="text-xs text-brand-dark/50 font-normal font-sans ml-1">/un</span>
                              )}
                            </span>
                          </div>

                          {/* Controls (Cart state dependent) */}
                          {isAdded ? (
                            <div className="flex items-center justify-between bg-brand-beige/50 border border-brand-gold/20 rounded-full p-1.5 shadow-inner">
                              <button
                                onClick={() => onUpdateQuantity(product.id, cartQty - 1)}
                                className="w-8 h-8 rounded-full bg-white text-brand-dark hover:bg-brand-dark hover:text-brand-gold transition-all flex items-center justify-center border border-brand-gold/10 hover:border-brand-gold cursor-pointer"
                                id={`decrement-${product.id}`}
                                title="Diminuir quantidade"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-display font-extrabold text-brand-dark px-4 text-base">
                                {cartQty} {product.category === 'empadas' ? 'un' : 'un'}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(product.id, cartQty + 1)}
                                className="w-8 h-8 rounded-full bg-white text-brand-dark hover:bg-brand-dark hover:text-brand-gold transition-all flex items-center justify-center border border-brand-gold/10 hover:border-brand-gold cursor-pointer"
                                id={`increment-${product.id}`}
                                title="Aumentar quantidade"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              {/* Selection quantity before adding */}
                              <div className="flex items-center border border-brand-gold/20 rounded-full px-2 bg-brand-beige/20 flex-shrink-0">
                                <button
                                  onClick={() => handleLocalChange(product.id, -1)}
                                  className="w-6 h-6 rounded-full text-brand-dark hover:bg-brand-beige flex items-center justify-center transition cursor-pointer"
                                  id={`local-dec-${product.id}`}
                                >
                                  <Minus className="w-3" />
                                </button>
                                <span className="w-6 text-center text-xs font-bold font-display text-brand-dark">
                                  {localQty}
                                </span>
                                <button
                                  onClick={() => handleLocalChange(product.id, 1)}
                                  className="w-6 h-6 rounded-full text-brand-dark hover:bg-brand-beige flex items-center justify-center transition cursor-pointer"
                                  id={`local-inc-${product.id}`}
                                >
                                  <Plus className="w-3" />
                                </button>
                              </div>

                              <button
                                onClick={() => {
                                  onAddToCart(product, localQty);
                                  // Reset local counter to 1
                                  setLocalQuantities({ ...localQuantities, [product.id]: 1 });
                                }}
                                className="flex-1 flex items-center justify-center gap-1.5 bg-brand-gold hover:bg-brand-dark text-brand-dark hover:text-brand-gold px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                                id={`add-btn-${product.id}`}
                              >
                                <ShoppingBag className="w-3.5 h-3.5" />
                                Adicionar
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
