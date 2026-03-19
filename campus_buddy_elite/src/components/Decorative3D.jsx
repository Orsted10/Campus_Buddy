import React from "react";
import { motion } from "framer-motion";

export const Decorative3D = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Glow Spheres */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] w-96 h-96 bg-primary/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, 30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]"
      />
      
      {/* Light Rays */}
      <div className="absolute left-[20%] top-0 w-px h-[200vh] bg-gradient-to-b from-transparent via-primary/20 to-transparent rotate-[35deg]" />
      <div className="absolute left-[45%] top-0 w-px h-[200vh] bg-gradient-to-b from-transparent via-primary/10 to-transparent rotate-[35deg] opacity-30" />
      <div className="absolute left-[70%] top-0 w-px h-[200vh] bg-gradient-to-b from-transparent via-secondary/20 to-transparent rotate-[35deg]" />

      {/* Floating 3D-like cubes/particles can be added here with Framer Motion if needed */}
    </div>
  );
};
