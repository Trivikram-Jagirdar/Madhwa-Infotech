import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasRevealEffect } from '../ui/canvas-effect';

const Innovation = () => {
  return (
    <div className="relative h-[400px] w-full bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Powering the Future with{' '}
            <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">
              AI Innovation
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto px-4">
            Our interconnected AI solutions work seamlessly together to transform your business operations
          </p>
        </div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0"
      >
        <CanvasRevealEffect
          animationSpeed={0.4}
          containerClassName="bg-transparent"
          colors={[
            [147, 51, 234], // Purple
            [219, 39, 119]  // Fuchsia
          ]}
          opacities={[0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1]}
          dotSize={3}
        />
      </motion.div>
    </div>
  );
};

export default Innovation;