import React from 'react';
import { motion } from 'framer-motion';

const ContactHero: React.FC = () => {
  return (
    <section className="px-4 md:px-8 pt-24 pb-8 md:pt-32 md:pb-12 bg-white">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-[200px] md:h-[260px] lg:h-[380px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl mx-auto max-w-[1800px] group"
      >
        {/* Background Image Container with Zoom Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2847&auto=format&fit=crop" 
            alt="Dark Cafe Interior" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </div>

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-[#0a0a0a]/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
        
        {/* Subtle Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 p-4">
          
          {/* Glassmorphism Container for Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative px-8 py-6 md:px-12 md:py-8 rounded-[2rem] backdrop-blur-sm bg-black/10 border border-white/5 flex flex-col items-center"
          >
            {/* Red Accent Dot */}
            <div className="w-2 h-2 bg-[#be123c] rounded-full mb-4 shadow-[0_0_15px_#be123c] animate-pulse" />

            {/* Main Title */}
            <h1 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-wide mb-3 drop-shadow-2xl">
              Bize Ulaşın
            </h1>

            {/* Red Accent Line */}
            <div className="w-16 h-0.5 bg-[#be123c]/60 rounded-full mb-4" />

            {/* Breadcrumb */}
            <div className="flex items-center gap-3 text-xs md:text-sm font-medium tracking-[0.2em] text-gray-300 uppercase">
              <span className="hover:text-white transition-colors cursor-pointer border-b border-transparent hover:border-white/50 pb-0.5">Homepage</span>
              <span className="opacity-40 text-[10px]">/</span>
              <span className="text-white border-b border-white/30 pb-0.5">Communication</span>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default ContactHero;