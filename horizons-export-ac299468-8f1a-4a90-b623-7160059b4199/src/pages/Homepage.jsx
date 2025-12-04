
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Phone, Shield, Radio, CheckCircle, ArrowRight, 
  MapPin, Battery, Wifi, Users, Star, Lock, Zap, ShoppingCart as ShoppingCartIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ShoppingCartComponent from '@/components/ShoppingCart';
import { useCart } from '@/hooks/useCart';

const Homepage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Shield className="w-8 h-8 text-orange-500" />,
      title: "Military-Grade Encryption",
      description: "AES-256 encryption ensures your team's communications remain completely private and secure from eavesdropping."
    },
    {
      icon: <Radio className="w-8 h-8 text-orange-500" />,
      title: "Nationwide 4G/LTE Coverage",
      description: "Forget range limits. Talk coast-to-coast instantly leveraging the nation's largest cellular networks."
    },
    {
      icon: <Battery className="w-8 h-8 text-orange-500" />,
      title: "All-Day Battery Life",
      description: "Heavy-duty batteries designed to last through the longest shifts without needing a recharge."
    },
    {
      icon: <Wifi className="w-8 h-8 text-orange-500" />,
      title: "Instant Connection",
      description: "Sub-second latency push-to-talk. Press the button and talk instantly to one person or the whole fleet."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Quick Connect USA - Nationwide Push-to-Talk Two-Way Radios</title>
        <meta name="description" content="Stop overpaying for radio communication. Get nationwide coverage, encryption, and instant push-to-talk for just $250. No contracts with Quick Connect USA." />
      </Helmet>

      <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans selection:bg-orange-500 selection:text-white">
        
        {/* Sticky Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/63a016128cbd62decd39d13af16b1c08.png" 
                alt="Quick Connect USA Logo" 
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/store" className="text-sm font-medium hover:text-orange-500 transition-colors">Store</Link>
              <a href="#features" className="text-sm font-medium hover:text-orange-500 transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium hover:text-orange-500 transition-colors">Pricing</a>
              <a href="#contact" className="text-sm font-medium hover:text-orange-500 transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:617-681-4100" className="hidden lg:flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                617-681-4100
              </a>
              
              <Button 
                variant="ghost" 
                size="icon"
                className="relative hover:bg-white/10 hover:text-orange-500 transition-colors text-white"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCartIcon className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-xs font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Button>

              <Link to="/account">
                <Button size="sm" className="bg-white text-black hover:bg-orange-500 hover:text-white border-0 font-bold transition-all duration-300 hidden sm:flex">
                  Account Portal
                </Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80"></div>
            {/* Dynamic Orange Orb */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/20 rounded-full blur-[120px]" 
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              {/* Hero Text */}
              <motion.div 
                style={{ opacity, scale }}
                className="lg:w-1/2 text-center lg:text-left space-y-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 font-semibold text-sm mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                  #1 Rated Push-to-Talk Network
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                  Quick Connect USA: Stop <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Overpaying</span> for Radio Service.
                </h1>
                
                <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Upgrade to nationwide coverage, instant connection, and military-grade encryption at a fraction of the cost of our competitors.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                  <Link to="/store">
                    <Button size="lg" className="h-14 px-8 text-lg bg-orange-500 hover:bg-orange-600 text-black font-bold rounded-full shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] transition-all duration-300 w-full sm:w-auto">
                      Shop Radios
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-gray-700 hover:bg-white hover:text-black text-white rounded-full transition-all duration-300 w-full sm:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    617-681-4100
                  </Button>
                </div>

                <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> No Contracts
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> Instant Setup
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" /> 30-Day Guarantee
                  </div>
                </div>
              </motion.div>

              {/* Hero Image */}
              <div className="lg:w-1/2 relative">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative z-10 flex justify-center"
                >
                  <img 
                    src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/30cc0b4f1bcd68734fac012cc7af4179.png" 
                    alt="Quick Connect USA Rugged Radio" 
                    className="w-full max-w-md mx-auto drop-shadow-[0_20px_50px_rgba(249,115,22,0.25)] transform hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Floating Badges */}
                  <motion.div 
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute -right-4 top-10 bg-black/80 backdrop-blur-md border border-orange-500/30 p-4 rounded-xl shadow-xl hidden md:block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-500 p-2 rounded-lg">
                        <Zap className="h-5 w-5 text-black" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Latency</div>
                        <div className="font-bold text-white">&lt; 0.5s</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute -left-4 bottom-10 bg-black/80 backdrop-blur-md border border-orange-500/30 p-4 rounded-xl shadow-xl hidden md:block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-green-500 p-2 rounded-lg">
                        <MapPin className="h-5 w-5 text-black" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Coverage</div>
                        <div className="font-bold text-white">Nationwide</div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <div className="border-y border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Nationwide Coverage", icon: <MapPin className="h-6 w-6" /> },
                { label: "AES-256 Encryption", icon: <Lock className="h-6 w-6" /> },
                { label: "Crystal Clear Audio", icon: <Wifi className="h-6 w-6" /> },
                { label: "Rugged Durability", icon: <Shield className="h-6 w-6" /> },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors cursor-default">
                  {item.icon}
                  <span className="font-medium text-sm md:text-base">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-black relative">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Industry Leaders Choose Quick Connect USA</h2>
              <p className="text-gray-400">Engineered for critical communications where reliability is non-negotiable.</p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
              {/* Feature Image Section */}
              <div className="lg:w-5/12 flex justify-center order-1">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative w-full max-w-sm"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/10 rounded-full blur-[80px]"></div>
                  <img 
                    src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/30cc0b4f1bcd68734fac012cc7af4179.png" 
                    alt="Quick Connect USA Device Features" 
                    className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
                  />
                </motion.div>
              </div>

              {/* Features List */}
              <div className="lg:w-7/12 grid md:grid-cols-2 gap-6 order-2">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/5 hover:border-orange-500/50 transition-all duration-300"
                  >
                    <div className="mb-6 bg-orange-500/10 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                      {React.cloneElement(feature.icon, { className: "w-8 h-8 text-orange-500 group-hover:text-black transition-colors" })}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-orange-500 transition-colors">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black to-gray-900"></div>
          <div className="absolute right-0 bottom-0 w-1/2 h-full bg-orange-500/5 blur-3xl"></div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-orange-600 rounded-[2.5rem] p-8 md:p-12 shadow-2xl transform hover:scale-[1.01] transition-transform duration-500">
              
              <div className="lg:w-1/2 text-white">
                <div className="inline-block bg-black/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold mb-6">
                  LIMITED TIME OFFER
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-black">The Complete Package from Quick Connect USA</h2>
                <ul className="space-y-4 mb-8">
                  {[
                    "Premium Rugged Two-Way Radio",
                    "Nationwide 4G LTE SIM Card Included",
                    "Charger, Belt Clip & Accessories",
                    "Free Programming & Setup",
                    "Lifetime Technical Support"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-black/80 font-medium text-lg">
                      <div className="bg-black text-orange-500 rounded-full p-1">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-5/12 w-full">
                <div className="bg-black p-8 md:p-10 rounded-3xl border border-white/10 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <div className="relative z-10">
                    <p className="text-gray-400 uppercase tracking-widest text-sm font-bold mb-2">One Time Cost</p>
                    <div className="flex items-start justify-center gap-1 mb-2">
                      <span className="text-4xl font-bold text-orange-500 mt-2">$</span>
                      <span className="text-8xl font-extrabold text-white tracking-tighter">250</span>
                    </div>
                    <p className="text-gray-400 mb-8">per device</p>
                    
                    <Link to="/store">
                      <Button className="w-full py-8 text-xl bg-orange-500 hover:bg-orange-600 text-black font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/25">
                        Order Now
                        <ArrowRight className="ml-2" />
                      </Button>
                    </Link>
                    <p className="text-xs text-gray-500 mt-4">30-Day Money Back Guarantee. No Questions Asked.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Testimonials / CTA Hybrid */}
        <section className="py-24 bg-black">
          <div className="container mx-auto px-6 text-center">
            <div className="flex justify-center mb-8 gap-1">
              {[1,2,3,4,5].map(star => <Star key={star} className="h-6 w-6 text-orange-500 fill-orange-500" />)}
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 max-w-4xl mx-auto leading-tight">
              "We switched our entire fleet to Quick Connect USA and saved over 40% on our annual communication costs."
            </h3>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-orange-500">
                <Users className="text-white h-8 w-8" />
              </div>
              <p className="font-bold text-white">Construction Fleet Manager</p>
              <p className="text-sm text-gray-500">Boston, MA</p>
            </div>

            <div className="mt-20 pt-20 border-t border-gray-800">
               <h2 className="text-4xl font-bold mb-8">Ready to upgrade your communication?</h2>
               <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                 Join thousands of satisfied customers who rely on Quick Connect USA for their daily operations.
               </p>
               <div className="flex flex-col md:flex-row gap-6 justify-center">
                  <Link to="/store">
                    <Button size="lg" className="px-10 py-6 text-lg bg-white text-black hover:bg-gray-200 font-bold rounded-full">
                      Get Started
                    </Button>
                  </Link>
                  <a href="tel:617-681-4100">
                    <Button size="lg" variant="outline" className="px-10 py-6 text-lg border-gray-700 text-white hover:border-orange-500 hover:text-orange-500 font-bold rounded-full">
                      Call 617-681-4100
                    </Button>
                  </a>
               </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-black pt-16 pb-8 border-t border-gray-900">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <img 
                  src="https://horizons-cdn.hostinger.com/ac299468-8f1a-4a90-b623-7160059b4199/63a016128cbd62decd39d13af16b1c08.png" 
                  alt="Quick Connect USA Logo" 
                  className="h-8 mb-6 opacity-80"
                />
                <p className="text-gray-400 max-w-sm leading-relaxed">
                  Providing reliable, nationwide push-to-talk solutions for businesses of all sizes. Cut costs without cutting corners.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-6">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Home</a></li>
                  <li><a href="#features" className="hover:text-orange-500 transition-colors">Features</a></li>
                  <li><a href="#pricing" className="hover:text-orange-500 transition-colors">Pricing</a></li>
                  <li><Link to="/account" className="hover:text-orange-500 transition-colors">Account Portal</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6">Contact Us</h4>
                <ul className="space-y-4 text-gray-400">
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-orange-500" />
                    <a href="tel:617-681-4100" className="hover:text-white transition-colors">617-681-4100</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-orange-500" />
                    <span>Nationwide Service</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <p>&copy; 2025 Quick Connect USA. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

        <ShoppingCartComponent isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default Homepage;
