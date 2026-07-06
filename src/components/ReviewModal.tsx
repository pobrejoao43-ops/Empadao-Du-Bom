import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowLeft, MessageSquare, MapPin, User, FileText, ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onConfirmOrder: (customerData: CustomerData) => void;
}

export interface CustomerData {
  name: string;
  deliveryMethod: 'delivery' | 'pickup';
  address: string;
  notes: string;
}

export default function ReviewModal({ isOpen, onClose, cart, onConfirmOrder }: ReviewModalProps) {
  const [customerData, setCustomerData] = useState<CustomerData>({
    name: '',
    deliveryMethod: 'delivery',
    address: '',
    notes: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const validate = (): boolean => {
    const tempErrors: { [key: string]: string } = {};
    if (!customerData.name.trim()) {
      tempErrors.name = 'O nome é obrigatório para o pedido.';
    }
    if (customerData.deliveryMethod === 'delivery' && !customerData.address.trim()) {
      tempErrors.address = 'O endereço de entrega é obrigatório.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleConfirm = () => {
    if (validate()) {
      onConfirmOrder(customerData);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-brand-dark/70 backdrop-blur-md"
            id="review-backdrop"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="fixed inset-x-4 top-[5%] bottom-[5%] md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:h-auto md:max-h-[85vh] bg-brand-beige border border-brand-gold/30 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
            id="review-modal-card"
          >
            {/* Header */}
            <div className="p-6 bg-brand-dark text-white border-b border-brand-gold/20 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-brand-gold" />
                <h3 className="font-display text-xl font-bold">Revise seu Pedido</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-brand-beige/80 hover:text-brand-gold hover:bg-white/10 transition cursor-pointer"
                id="close-review-btn"
                title="Fechar revisão"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Form & Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Step Title */}
              <div className="bg-brand-gold/10 border border-brand-gold/30 p-4 rounded-xl text-xs sm:text-sm text-brand-dark leading-relaxed">
                📢 <b>Atenção:</b> Revise os itens abaixo e informe seus dados de entrega. Ao clicar em <b>Confirmar Pedido</b>, abriremos o WhatsApp para você enviar a mensagem com um só clique!
              </div>

              {/* Order Items Review */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider border-b border-brand-gold/15 pb-2">
                  🧺 Resumo dos Itens
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto border border-brand-gold/10 rounded-xl bg-white p-3 divide-y divide-brand-beige">
                  {cart.map(item => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between py-2 text-sm first:pt-0 last:pb-0"
                      id={`review-item-${item.product.id}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-display font-extrabold text-brand-medium">
                          {item.quantity}x
                        </span>
                        <div>
                          <span className="font-medium text-brand-dark">{item.product.name}</span>
                          <span className="block text-[10px] text-brand-gold font-semibold -mt-0.5">
                            {item.product.weight}
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-brand-medium text-right">
                        R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total box */}
                <div className="bg-brand-dark/5 p-4 rounded-xl flex justify-between items-baseline">
                  <span className="font-display font-bold text-brand-dark text-sm">Valor total do pedido:</span>
                  <span className="font-display font-extrabold text-brand-medium text-xl">
                    R$ {totalPrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* Customer Info Form */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider border-b border-brand-gold/15 pb-2">
                  👤 Informações do Cliente
                </h4>

                <div className="grid grid-cols-1 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-brand-gold" /> Nome Completo *
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: João da Silva"
                      value={customerData.name}
                      onChange={e => setCustomerData({ ...customerData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-white border ${
                        errors.name ? 'border-red-500' : 'border-brand-gold/25 focus:border-brand-gold'
                      } text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition`}
                      id="input-customer-name"
                    />
                    {errors.name && (
                      <span className="text-red-600 text-xs mt-1 block font-medium">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Delivery Method Toggle */}
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                      🛵 Como deseja receber? *
                    </label>
                    <div className="grid grid-cols-2 gap-3" id="delivery-method-group">
                      <button
                        type="button"
                        onClick={() => setCustomerData({ ...customerData, deliveryMethod: 'delivery' })}
                        className={`py-3 px-4 rounded-xl text-sm font-bold border transition flex items-center justify-center gap-2 cursor-pointer ${
                          customerData.deliveryMethod === 'delivery'
                            ? 'bg-brand-dark border-brand-gold text-brand-gold'
                            : 'bg-white border-brand-gold/20 text-brand-dark hover:bg-brand-beige/30'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        Entrega em Casa
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomerData({ ...customerData, deliveryMethod: 'pickup' })}
                        className={`py-3 px-4 rounded-xl text-sm font-bold border transition flex items-center justify-center gap-2 cursor-pointer ${
                          customerData.deliveryMethod === 'pickup'
                            ? 'bg-brand-dark border-brand-gold text-brand-gold'
                            : 'bg-white border-brand-gold/20 text-brand-dark hover:bg-brand-beige/30'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Retirar no Local
                      </button>
                    </div>
                  </div>

                  {/* Conditional Address field */}
                  {customerData.deliveryMethod === 'delivery' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold" /> Endereço Completo de Entrega *
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Rua, Número, Bairro, Cidade, Complemento ou Referência"
                        value={customerData.address}
                        onChange={e => setCustomerData({ ...customerData, address: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-white border ${
                          errors.address ? 'border-red-500' : 'border-brand-gold/25 focus:border-brand-gold'
                        } text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition`}
                        id="input-customer-address"
                      />
                      {errors.address && (
                        <span className="text-red-600 text-xs mt-1 block font-medium">
                          {errors.address}
                        </span>
                      )}
                    </motion.div>
                  )}

                  {/* Optional notes */}
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-brand-gold" /> Observações do Pedido (Opcional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ex: Frango sem cebola, talheres extras, ponto de referência..."
                      value={customerData.notes}
                      onChange={e => setCustomerData({ ...customerData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-brand-gold/25 focus:border-brand-gold text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition"
                      id="input-customer-notes"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-6 border-t border-brand-gold/20 bg-white flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 border border-brand-gold/30 hover:border-brand-dark rounded-full text-brand-dark hover:text-brand-dark font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                id="edit-order-btn"
              >
                <ArrowLeft className="w-4 h-4" />
                Editar Pedido
              </button>

              <button
                onClick={handleConfirm}
                className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-emerald-600/15 flex items-center justify-center gap-1.5 cursor-pointer"
                id="confirm-order-btn"
              >
                <MessageSquare className="w-4 h-4" />
                Confirmar Pedido
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
