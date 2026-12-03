import React from 'react';
import { motion, useScroll } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <motion.div
        className="h-[2px] bg-gradient-to-r from-[#E09290] via-[#111111] to-[#E09290] origin-left will-change-transform"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
};

