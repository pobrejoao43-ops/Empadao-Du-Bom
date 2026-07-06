import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onCheckout
}: CartDrawerProps) {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Calculate box requirements for 130g empadas
  const empadasInCart = cart
    .filter(item => item.product.category === 'empadas')
    .reduce((sum, item) => sum + item.quantity, 0);

  const isEmpadasValid = empadasInCart === 0 || empadasInCart % 9 === 0;
  const missingEmpadas = empadasInCart % 9 === 0 ? 0 : 9 - (empadasInCart % 9);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-sm"
            id="cart-backdrop"
          />

          {/* Sidebar Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:max-w-md bg-brand-beige border-l border-brand-gold/20 shadow-2xl flex flex-col"
            id="cart-sidebar-drawer"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-gold/20 bg-brand-dark text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-gold" />
                <h3 className="font-display text-xl font-bold">Seu Carrinho</h3>
                <span className="bg-brand-gold text-brand-dark text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-brand-beige/80 hover:text-brand-gold hover:bg-white/10 transition cursor-pointer"
                id="close-cart-btn"
                title="Fechar carrinho"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <div className="w-20 h-20 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-6">
                    <ShoppingBag className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-brand-dark mb-2">
                    Carrinho Vazio
                  </h4>
                  <p className="text-sm text-brand-dark/70 max-w-xs mb-8">
                    Você ainda não adicionou nenhuma delícia ao seu pedido. Vá até o cardápio e escolha suas favoritas!
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-brand-dark hover:bg-brand-gold text-brand-gold hover:text-brand-dark border border-brand-gold/30 px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-colors duration-300 cursor-pointer"
                    id="back-to-menu"
                  >
                    Voltar ao Cardápio
                  </button>
                </div>
              ) : (
                <>
                  {/* Warning regarding 9-unit boxes */}
                  {empadasInCart > 0 && (
                    <div
                      className={`p-4 rounded-xl border flex gap-3 text-sm ${
                        isEmpadasValid
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800'
                          : 'bg-amber-500/10 border-amber-500/30 text-amber-900'
                      }`}
                      id="cart-empada-alert"
                    >
                      {isEmpadasValid ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h5 className="font-bold font-display">
                          {isEmpadasValid ? 'Caixa de Empadas Completa!' : 'Ajuste sua Caixa de Empadas'}
                        </h5>
                        <p className="text-[12.5px] mt-1 leading-relaxed opacity-90">
                          {isEmpadasValid
                            ? `Tudo certo! Você montou ${empadasInCart / 9} caixa(s) de empadas completas (múltiplos de 9).`
                            : `As empadas de 130g são vendidas apenas em caixas de 9 unidades. Você possui ${empadasInCart} no carrinho. Adicione mais ${missingEmpadas} para fechar a caixa.`}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Items List */}
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div
                        key={item.product.id}
                        className="bg-white rounded-xl p-4 border border-brand-gold/10 flex gap-3 shadow-sm hover:shadow-md transition-all duration-300"
                        id={`cart-item-${item.product.id}`}
                      >
                        {/* Miniature product image */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-brand-beige flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start gap-2">
                              <h5 className="font-display font-bold text-sm text-brand-dark line-clamp-1">
                                {item.product.name}
                              </h5>
                              <button
                                onClick={() => onRemoveFromCart(item.product.id)}
                                className="text-brand-dark/40 hover:text-red-600 transition p-0.5 cursor-pointer"
                                id={`remove-item-${item.product.id}`}
                                title="Remover item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <span className="text-[11px] text-brand-gold uppercase tracking-wider font-semibold">
                              {item.product.weight}
                            </span>
                          </div>

                          {/* Controls & Price */}
                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity Selector */}
                            <div className="flex items-center border border-brand-gold/20 rounded-full px-1.5 py-0.5 bg-brand-beige/30">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="w-5 h-5 rounded-full text-brand-dark hover:bg-white flex items-center justify-center transition cursor-pointer"
                                id={`cart-dec-${item.product.id}`}
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-brand-dark">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="w-5 h-5 rounded-full text-brand-dark hover:bg-white flex items-center justify-center transition cursor-pointer"
                                id={`cart-inc-${item.product.id}`}
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>

                            {/* Subtotal */}
                            <span className="text-xs font-bold font-display text-brand-medium">
                              R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-brand-gold/20 bg-white">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-sm text-brand-dark/75">
                    <span>Subtotal de itens:</span>
                    <span className="font-semibold">{totalItems} unidades</span>
                  </div>

                  {empadasInCart > 0 && (
                    <div className="flex justify-between items-center text-xs text-brand-gold font-medium">
                      <span>Total em empadas de 130g:</span>
                      <span>
                        {empadasInCart} un. ({Math.ceil(empadasInCart / 9)} caixas)
                      </span>
                    </div>
                  )}

                  <div className="h-[1px] bg-brand-beige my-2" />

                  <div className="flex justify-between items-baseline">
                    <span className="font-display font-bold text-brand-dark text-base">Valor Total:</span>
                    <span className="font-display font-extrabold text-brand-medium text-2xl">
                      R$ {totalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                {/* Submit button with visual state warnings if empadas are not valid */}
                {!isEmpadasValid && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-900 rounded-xl mb-4 text-center text-xs font-semibold">
                    ⚠️ As empadas de 130g são vendidas apenas em caixas de 9 unidades. Faltam {missingEmpadas} {missingEmpadas === 1 ? 'unidade' : 'unidades'} para fechar a caixa e liberar o pedido.
                  </div>
                )}

                <button
                  onClick={onCheckout}
                  disabled={!isEmpadasValid}
                  className={`w-full py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 ${
                    isEmpadasValid
                      ? 'bg-brand-dark hover:bg-brand-gold text-brand-gold hover:text-brand-dark shadow-lg hover:shadow-brand-gold/15 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed border-transparent'
                  }`}
                  id="checkout-trigger-btn"
                >
                  Finalizar Pedido
                </button>
                <button
                  onClick={onClose}
                  className="w-full mt-3 text-brand-dark/60 hover:text-brand-dark text-xs font-semibold uppercase tracking-wider text-center cursor-pointer"
                  id="continue-shopping"
                >
                  Continuar Escolhendo
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
