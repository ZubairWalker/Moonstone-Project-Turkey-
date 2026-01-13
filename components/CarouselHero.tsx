import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  headline: string;
  subtitle: string;
  cta: string;
  category: string;
}

const slides: Slide[] = [
  // Coffee Slides
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2669&auto=format&fit=crop", // Coffee on table
    headline: "Protein is here.",
    subtitle: "Your daily coffee ritual just got a boost.",
    cta: "ORDER NOW",
    category: "Coffee"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2574&auto=format&fit=crop", // Cappuccino ambiance
    headline: "Fuel your morning.",
    subtitle: "Smooth taste, strong energy.",
    cta: "ORDER NOW",
    category: "Coffee"
  },
  // Bakery Slides
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=2626&auto=format&fit=crop", // Cake slice
    headline: "Sweet moments.",
    subtitle: "Handcrafted cakes made fresh daily.",
    cta: "VIEW MENU",
    category: "Bakery"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2670&auto=format&fit=crop", // Cheesecake
    headline: "Baked with love.",
    subtitle: "Perfect for every celebration.",
    cta: "ORDER CAKE",
    category: "Bakery"
  },
  // Fashion Slides
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2670&auto=format&fit=crop", // Fashion Model
    headline: "New Season Drop.",
    subtitle: "Elevate your everyday style.",
    cta: "SHOP NOW",
    category: "Fashion"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2670&auto=format&fit=crop", // Fashion Model 2
    headline: "Wear Confidence.",
    subtitle: "Designed for comfort & style.",
    cta: "SHOP NOW",
    category: "Fashion"
  }
];

const CarouselHero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1, // Slight zoom out on exit for premium feel
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = slides.length - 1;
      if (nextIndex >= slides.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  return (
    <section 
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
            scale: { duration: 0.7 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].headline}
              className="w-full h-full object-cover object-center md:object-right" // Focus right on desktop
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          </div>

          {/* Content Container */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-[1800px] mx-auto w-full px-6 md:px-12">
              <div className="max-w-xl text-white">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20"
                >
                  {slides[currentIndex].category}
                </motion.span>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight tracking-tight shadow-black drop-shadow-lg"
                >
                  {slides[currentIndex].headline}
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-lg md:text-xl text-gray-200 mb-8 font-medium drop-shadow-md"
                >
                  {slides[currentIndex].subtitle}
                </motion.p>
                
                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-md font-bold uppercase tracking-wide hover:bg-gray-100 transition-colors shadow-lg group/btn"
                >
                  {slides[currentIndex].cta}
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-10 pointer-events-none">
        <button
          onClick={() => paginate(-1)}
          className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 bg-black/30 backdrop-blur-md hover:bg-[#be123c] text-white flex items-center justify-center rounded-lg border border-white/10 transition-all duration-300 hover:scale-110 active:scale-95 group/arrow"
          aria-label="Previous slide"
        >
          <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 group-hover/arrow:-translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-10 pointer-events-none">
        <button
          onClick={() => paginate(1)}
          className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 bg-black/30 backdrop-blur-md hover:bg-[#be123c] text-white flex items-center justify-center rounded-lg border border-white/10 transition-all duration-300 hover:scale-110 active:scale-95 group/arrow"
          aria-label="Next slide"
        >
          <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover/arrow:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-white w-6 md:w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselHero;