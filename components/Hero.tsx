import React from 'react';
import { Play, CheckCircle2, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen bg-white pt-16 md:pt-20 lg:h-screen lg:max-h-[1080px] flex items-center justify-center p-4 md:p-6 lg:p-8">
      
      <div className="w-full h-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Left Column: Content Focus */}
        <div className="bg-[#0b0f19] text-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none">
          
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Subtitle */}
            <h3 className="font-serif italic text-amber-500/90 text-sm md:text-base tracking-wider mb-6">
              Flavors That Suit Every Moment of the Day
            </h3>

            {/* Headline */}
            <h1 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6 tracking-tight">
              Taste the <span className="text-amber-500">Love</span> in <br className="hidden md:block"/>
              Every <span className="text-amber-500">Bite</span>.
            </h1>

            {/* Paragraph */}
            <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed mb-10 max-w-md">
              In this kitchen, where traditional recipes are blended with original touches, we add flavor to every moment, from breakfasts to special celebrations.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
              <button className="group flex items-center gap-2 bg-[#be123c] hover:bg-[#9f1239] text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-red-900/20">
                <span>Go to Gallery</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <button className="group flex items-center gap-3 text-white hover:text-amber-500 transition-colors duration-300">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-500/50 transition-colors">
                    <Play className="w-4 h-4 fill-current ml-1" />
                </div>
                <span className="font-medium text-sm tracking-wide">Promotional Video</span>
              </button>
            </div>

            {/* Features Footer */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
              {[
                "Fresh Every Day",
                "Handmade Flavors", 
                "Natural & Safe"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#be123c]" />
                  <span className="text-sm font-medium text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Focus */}
        <div className="relative h-[50vh] lg:h-auto rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none overflow-hidden group">
          {/* Main Image */}
          <img 
            src="./moonstone/2025-12-16 (2) copy.png" 
            alt="Artisan Bakery Display" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>

          {/* Floating Card */}
          <div className="absolute bottom-8 right-8 lg:bottom-12 lg:-right-4 bg-white text-black p-6 rounded-2xl shadow-xl max-w-xs transform lg:-translate-x-16 backdrop-blur-md bg-white/95">
             <h4 className="font-serif text-2xl font-bold mb-3 text-[#be123c]">100% <br/>Natural</h4>
             <p className="text-gray-600 text-xs leading-relaxed">
               Traditional recipes, master hands, and every product from a loving kitchen are a story waiting to be tasted.
             </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;