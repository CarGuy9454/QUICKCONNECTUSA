
import React, { useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart as ShoppingCartIcon, X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { initializeCheckout } from '@/api/EcommerceApi';
import { useToast } from '@/components/ui/use-toast';

const ShoppingCart = ({ isCartOpen, setIsCartOpen }) => {
  const { toast } = useToast();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const handleCheckout = useCallback(async () => {
    if (cartItems.length === 0) {
      toast({
        title: 'Your cart is empty',
        description: 'Add some products to your cart before checking out.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const items = cartItems.map(item => ({
        variant_id: item.variant.id,
        quantity: item.quantity,
      }));

      const successUrl = `${window.location.origin}/success`;
      const cancelUrl = window.location.href;

      const { url } = await initializeCheckout({ items, successUrl, cancelUrl });

      clearCart();
      window.location.href = url;
    } catch (error) {
      toast({
        title: 'Checkout Error',
        description: 'There was a problem initializing checkout. Please try again.',
        variant: 'destructive',
      });
    }
  }, [cartItems, clearCart, toast]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[100]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-gray-900 border-l border-white/10 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/20">
              <div className="flex items-center gap-3">
                <ShoppingCartIcon className="h-5 w-5 text-orange-500" />
                <h2 className="text-xl font-bold text-white">Your Cart</h2>
              </div>
              <Button onClick={() => setIsCartOpen(false)} variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-white/10 rounded-full">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-grow p-6 overflow-y-auto space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center text-gray-500 h-full flex flex-col items-center justify-center">
                  <div className="bg-white/5 p-6 rounded-full mb-4">
                    <ShoppingCartIcon size={48} className="text-gray-600" />
                  </div>
                  <p className="text-lg font-medium text-white mb-2">Your cart is empty</p>
                  <p className="text-sm">Looks like you haven't added any items yet.</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <motion.div 
                    layout
                    key={item.variant.id} 
                    className="flex gap-4 bg-black/40 p-4 rounded-xl border border-white/5"
                  >
                    <div className="h-20 w-20 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                      <img 
                        src={item.product.image} 
                        alt={item.product.title} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-white text-sm line-clamp-1">{item.product.title}</h3>
                        <p className="text-xs text-gray-400 mt-1">{item.variant.title}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-orange-500 font-bold text-sm">
                          {item.variant.sale_price_formatted || item.variant.price_formatted}
                        </p>
                        
                        <div className="flex items-center gap-3">
                          <div className="flex items-center bg-white/10 rounded-lg h-8">
                            <button 
                              onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))}
                              className="w-8 h-full flex items-center justify-center hover:bg-white/10 rounded-l-lg text-white transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-xs font-medium text-white">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                              className="w-8 h-full flex items-center justify-center hover:bg-white/10 rounded-r-lg text-white transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.variant.id)}
                            className="text-gray-500 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/20">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-gray-400 text-sm">
                    <span>Subtotal</span>
                    <span className="text-white">{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400 text-sm">
                    <span>Shipping</span>
                    <span className="text-green-500 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between items-center text-white text-lg font-bold pt-3 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-orange-500">{getCartTotal()}</span>
                  </div>
                </div>
                <Button 
                  onClick={handleCheckout} 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-6 text-lg rounded-xl transition-all shadow-lg hover:shadow-orange-500/20"
                >
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;
