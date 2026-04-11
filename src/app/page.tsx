'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/wahed/Navbar';
import Hero from '@/components/wahed/Hero';
import Heritage from '@/components/wahed/Heritage';
import ProductGrid from '@/components/wahed/ProductGrid';
import MarqueeProducts from '@/components/wahed/MarqueeProducts';
import VideoHub from '@/components/wahed/VideoHub';
import TrustAndFooter from '@/components/wahed/TrustAndFooter';
import WhatsAppFAB from '@/components/wahed/WhatsAppFAB';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-onyx">
      <Navbar />

      <main className="flex-1">
        <Hero />

        {/* Decorative Divider */}
        <div className="section-divider mx-auto max-w-4xl" />

        <Heritage />

        <ProductGrid />

        <MarqueeProducts />

        <VideoHub />

        <TrustAndFooter />
      </main>

      <WhatsAppFAB />

      {/* Loading Animation */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="fixed inset-0 z-[100] bg-onyx flex items-center justify-center pointer-events-none"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="font-amiri text-4xl sm:text-5xl font-bold text-gold-gradient mb-2">
            وحد الله
          </h1>
          <div className="w-16 h-px bg-gold/40 mx-auto">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.3, duration: 1.5, ease: 'easeInOut' }}
              className="h-full bg-gold"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
