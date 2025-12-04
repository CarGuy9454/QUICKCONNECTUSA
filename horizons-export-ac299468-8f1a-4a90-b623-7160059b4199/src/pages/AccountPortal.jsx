
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AccountPortal = () => {
  return (
    <>
      <Helmet>
        <title>Quick Connect USA - Customer & Dispatch Portals</title>
        <meta name="description" content="Access your Quick Connect USA customer account portal or dispatch portal. Secure and efficient access for your push-to-talk radio service." />
      </Helmet>

      <div className="min-h-screen bg-black text-white overflow-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
          <motion.div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -20, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex justify-between items-center px-6 py-4 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="h-5 w-5 text-orange-500" />
            <span className="text-orange-500 font-medium">Back to Home</span>
          </Link>
          <img 
            src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/0abbc8711c557a077136e2f962754897.png" 
            alt="Quick Connect USA Logo" 
            className="h-10 w-auto"
          />
        </nav>

        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Welcome to Your Quick Connect USA Portals</h1>
            <p className="text-lg text-gray-300">Choose the portal that suits your needs.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
            {/* Accounts Portal Square */}
            <motion.a
              href="https://www.poc-global.com/#/login"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-orange-500/20 shadow-2xl hover:border-orange-500 transition-all duration-300 transform hover:scale-105"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="bg-orange-500 group-hover:bg-orange-600 p-5 rounded-2xl mb-6 transition-colors duration-300">
                  <Users className="h-12 w-12 text-black" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">Accounts Portal</h2>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-300">Manage your billing, services, and account settings.</p>
                <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 px-6 transition-all duration-300">
                  Go to Accounts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.a>

            {/* Dispatch Portal Square */}
            <motion.a
              href="https://d.poc-global.com/#/Login"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-orange-500/20 shadow-2xl hover:border-orange-500 transition-all duration-300 transform hover:scale-105"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="bg-orange-500 group-hover:bg-orange-600 p-5 rounded-2xl mb-6 transition-colors duration-300">
                  <MapPin className="h-12 w-12 text-black" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">Dispatch Portal</h2>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-300">Access real-time dispatching and fleet management tools.</p>
                <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 px-6 transition-all duration-300">
                  Go to Dispatch
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountPortal;
