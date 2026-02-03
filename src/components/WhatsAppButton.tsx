import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="mb-4 mr-2 bg-white px-4 py-3 rounded-2xl shadow-xl border border-slate-100 max-w-xs relative items-center hidden md:flex"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 bg-slate-200 p-1 rounded-full hover:bg-slate-300 transition-colors"
            >
              <X size={12} />
            </button>
            <div className="flex-1">
              <p className="font-bold text-slate-800 text-sm">Chat with us!</p>
              <p className="text-slate-500 text-xs">Doctor is available for advice.</p>
            </div>
            {/* Triangle pointer */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-slate-100 transform rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/1234567890" // Replace with actual number
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-green-500/40 transition-shadow flex items-center justify-center"
      >
        <MessageCircle size={32} fill="white" />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
