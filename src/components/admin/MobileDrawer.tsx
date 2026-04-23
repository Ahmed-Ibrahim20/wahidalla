"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import PremiumSidebar from "./PremiumSidebar";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
          />

          {/* Drawer (Sliding from Right for RTL) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed top-0 right-0 h-screen z-[70] md:hidden shadow-[-20px_0_40px_rgba(0,0,0,0.5)]"
          >
            {/* Close Button overlaying the drawer slightly */}
            <button
              onClick={onClose}
              className="absolute top-6 left-6 p-2 rounded-full bg-onyx-light border border-gold/20 text-gold hover:bg-gold hover:text-onyx transition-colors z-[80] shadow-lg"
            >
              <X className="w-5 h-5" strokeWidth={2.5} />
            </button>

            {/* Render the full sidebar inside the drawer */}
            <PremiumSidebar />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
