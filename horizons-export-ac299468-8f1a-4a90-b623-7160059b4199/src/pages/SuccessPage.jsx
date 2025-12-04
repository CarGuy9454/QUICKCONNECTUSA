
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Order Confirmed - Quick Connect USA</title>
      </Helmet>
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 relative overflow-hidden">
        
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative z-10 max-w-md w-full bg-gray-900/80 backdrop-blur-md border border-white/10 rounded-3xl p-10 text-center shadow-2xl"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <div className="h-24 w-24 bg-green-500/20 rounded-full flex items-center justify-center ring-4 ring-green-500/10">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
          </motion.div>
          
          <h1 className="text-3xl font-bold mb-4 text-white">Payment Successful!</h1>
          <p className="text-gray-400 mb-10 leading-relaxed">
            Thank you for your purchase. Your order has been confirmed and will be shipped shortly.
          </p>
          
          <Link to="/">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold py-6 text-lg rounded-xl transition-all">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Return to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;
