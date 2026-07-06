import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowUp, ChevronDown, Sparkles } from 'lucide-react';
import { Product, CartItem } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Catalog from './components/Catalog';
import CartDrawer from './components/CartDrawer';
import ReviewModal, { CustomerData } from './components/ReviewModal';
import Footer from './components/Footer';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load cart from sessionStorage on mount (persistent while the tab is open)
  useEffect(() => {
    try {
      const savedCart = sessionStorage.getItem('empadao_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Error loading cart from sessionStorage:', e);
    }
  }, []);

  // Save cart to sessionStorage whenever it changes
  useEffect(() => {
    try {
      sessionStorage.setItem('empadao_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to sessionStorage:', e);
    }
  }, [cart]);

  // Handle scroll to show/hide "Scroll to top" floating button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
    // Open cart drawer immediately to provide instant feedback and delightful UX!
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const handleCheckout = () => {
    const empadasInCart = cart
      .filter(item => item.product.category === 'empadas')
      .reduce((sum, item) => sum + item.quantity, 0);
    const isEmpadasValid = empadasInCart === 0 || empadasInCart % 9 === 0;

    if (!isEmpadasValid) return;

    setIsCartOpen(false);
    setIsReviewOpen(true);
  };

  const handleConfirmOrder = (customerData: CustomerData) => {
    // Generate WhatsApp message
    const WHATSAPP_NUMBER = '5535991074884';
    
    let message = `Olá! Gostaria de fazer o seguinte pedido:\n\n`;
    message += `*Cliente:* ${customerData.name}\n`;
    message += `*Método:* ${customerData.deliveryMethod === 'delivery' ? 'Entrega em Casa' : 'Retirada no Local'}\n`;
    
    if (customerData.deliveryMethod === 'delivery') {
      message += `*Endereço:* ${customerData.address}\n`;
    }
    
    if (customerData.notes.trim()) {
      message += `*Observações:* ${customerData.notes}\n`;
    }
    
    message += `\n*Itens do Pedido:*\n`;
    
    // Group and list items
    cart.forEach(item => {
      const subtotal = item.product.price * item.quantity;
      message += `- ${item.quantity}x ${item.product.name} (${item.product.weight}) - R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    });
    
    const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    message += `\n*Total:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;
    message += `Aguardo confirmação.\nObrigado!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open in a new tab
    window.open(whatsappUrl, '_blank');
    
    // Clear cart upon confirmation
    setCart([]);
    setIsReviewOpen(false);
  };

  const totalItemsInCart = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPriceInCart = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-beige" id="app-root">
      {/* Header sticky navbar */}
      <Header cart={cart} onOpenCart={() => setIsCartOpen(true)} />

      {/* Main sections */}
      <main className="flex-grow">
        <Hero />
        <HowItWorks />
        <Catalog
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <Features />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sliding Side Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      {/* Confirm and Review order modal */}
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        cart={cart}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Floating Bottom Right Cart Button (As requested by the prompt!) */}
      <AnimatePresence>
        {totalItemsInCart > 0 && !isCartOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 right-6 z-30 flex items-center gap-3 bg-brand-dark hover:bg-brand-medium text-brand-gold hover:text-white px-5 py-4 rounded-full font-bold shadow-2xl transition-all duration-300 border-2 border-brand-gold hover:scale-105 active:scale-95 cursor-pointer group"
            id="floating-cart-btn"
          >
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-brand-gold text-brand-dark text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-brand-dark group-hover:scale-110 transition-transform">
                {totalItemsInCart}
              </span>
            </div>
            <div className="text-left leading-none">
              <span className="block text-[10px] uppercase tracking-widest text-brand-gold/80 font-medium">Ver Sacola</span>
              <span className="block text-sm font-display font-bold">
                R$ {totalPriceInCart.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Scroll To Top Button (If cart is not covering it) */}
      <AnimatePresence>
        {showScrollTop && (totalItemsInCart === 0 || isCartOpen) && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-30 p-3.5 rounded-full bg-brand-gold hover:bg-brand-dark text-brand-dark hover:text-brand-gold border border-brand-gold/30 shadow-xl transition-all duration-300 cursor-pointer"
            id="floating-scroll-top"
            title="Voltar ao topo"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
