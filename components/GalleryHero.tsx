import React from 'react';
import { motion } from 'framer-motion';

const GalleryHero: React.FC = () => {
  return (
    <section className="px-4 md:px-8 pt-24 pb-8 md:pt-32 md:pb-12 bg-white">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-[200px] md:h-[260px] lg:h-[380px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl mx-auto max-w-[1800px]"
      >
        {/* Collage Background Layer */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-1">
          {/* Fashion - Dominant Image (Left & Center) */}
          <div className="col-span-8 md:col-span-9 h-full relative">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000&auto=format&fit=crop" 
              alt="Fashion Model" 
              className="w-full h-full object-cover blur-[1px]"
            />
          </div>
          
          {/* Secondary Images (Right Side Stack) */}
          <div className="col-span-4 md:col-span-3 h-full grid grid-rows-2">
            <div className="relative overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=800&auto=format&fit=crop" 
                 alt="Cake" 
                 className="w-full h-full object-cover blur-[1px]"
               />
            </div>
            <div className="relative overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop" 
                 alt="Coffee" 
                 className="w-full h-full object-cover blur-[1px]"
               />
            </div>
          </div>
        </div>

        {/* Cinematic Overlays */}
        {/* 1. Base Darkening */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* 2. Top/Bottom Heavy Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />
        
        {/* 3. Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 p-4">
          
          {/* Red Accent Dot */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="w-2 h-2 bg-[#be123c] rounded-full mb-4 shadow-[0_0_10px_#be123c]"
          />

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-wide mb-2 drop-shadow-lg"
          >
            Galeri
          </motion.h1>

          {/* Breadcrumb */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex items-center gap-2 text-xs md:text-sm font-medium tracking-widest text-gray-300 uppercase"
          >
            <span className="opacity-70">Anasayfa</span>
            <span className="opacity-40">/</span>
            <span className="text-white">Galeri</span>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default GalleryHero;