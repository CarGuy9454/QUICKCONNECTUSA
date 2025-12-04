
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart as ShoppingCartIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductsList from '@/components/ProductsList';
import ShoppingCart from '@/components/ShoppingCart';
import { useCart } from '@/hooks/useCart';

const StorePage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <Helmet>
        <title>Store - Quick Connect USA</title>
        <meta name="description" content="Browse our selection of rugged push-to-talk radios and accessories." />
      </Helmet>

      <div className="min-h-screen bg-black text-white font-sans">
        {/* Nav */}
        <nav className="border-b border-white/10 bg-black/95 backdrop-blur sticky top-0 z-40">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group">
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Home</span>
            </Link>
            
            <img 
              src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/63a016128cbd62decd39d13af16b1c08.png" 
              alt="Quick Connect USA Logo" 
              className="h-8 w-auto opacity-80 hidden md:block"
            />

            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                className="relative hover:bg-white/10 hover:text-orange-500 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCartIcon className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-xs font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-6 py-16">
          <div className="text-center mb-20">
             <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Our Products</h1>
             <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
               Professional communication equipment built for the toughest environments. Reliable, rugged, and ready for duty.
             </p>
          </div>
          
          <ProductsList />
        </main>
        
        {/* Footer Mini */}
        <footer className="border-t border-white/10 py-12 mt-20">
            <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
                <p>&copy; 2025 Quick Connect USA. Secure Online Store.</p>
            </div>
        </footer>

        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default StorePage;
