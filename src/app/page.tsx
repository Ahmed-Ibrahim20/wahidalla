'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/wahed/Hero';
import Heritage from '@/components/wahed/Heritage';
import BenefitsSection from '@/components/wahed/BenefitsSection';
import ProductGrid from '@/components/wahed/ProductGrid';
import MarqueeProducts from '@/components/wahed/MarqueeProducts';
import VideoHub from '@/components/wahed/VideoHub';
import Philosophy from '@/components/wahed/Philosophy';
import CounterSection from '@/components/wahed/CounterSection';
import TrustSignals from '@/components/wahed/TrustSignals';

export default function Home() {
  return (
    <div className="flex flex-col bg-onyx">
      <main className="flex-1">
        <Hero />

        {/* Decorative Divider */}
        <div className="section-divider mx-auto max-w-4xl" />

        <Philosophy />
        {/* <BenefitsSection /> */}

        <MarqueeProducts />
        <CounterSection />
        <ProductGrid />
        <VideoHub />
        <TrustSignals />
      </main>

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
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mb-4"
          >
            <img
              src="/images/logo.png"
              alt="وحد الله"
              className="h-28 sm:h-32 w-auto object-contain mx-auto"
            />
          </motion.div>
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
