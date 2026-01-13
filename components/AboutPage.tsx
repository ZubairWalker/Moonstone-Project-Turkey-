import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import FeaturedSection from './FeaturedSection';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen bg-white">
      {/* Intro Section */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
        
        {/* Left Column: Content */}
        <div className="space-y-8 order-2 lg:order-1">
           {/* Label */}
           <span className="text-[#be123c] font-bold tracking-widest text-sm uppercase block">
             About us
           </span>
           
           {/* Headline */}
           <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black leading-tight">
             Tradition Meets <br/> Modern Taste
           </h1>
           
           {/* Paragraphs */}
           <div className="space-y-6 text-gray-500 text-lg leading-relaxed max-w-lg">
             <p>
               Moonstone provides services by combining its experience in the field of fashion and lifestyle with a contemporary service approach. All of our products are curated under daily and hygienic conditions and are presented in accordance with the highest quality standards.
             </p>
             <p>
               We also offer professional solutions for corporate events, bulk orders and special occasions. We always prioritize customer satisfaction and combine taste with confidence.
             </p>
           </div>
           
           {/* Bullet Points */}
           <div className="space-y-4 pt-2">
             <div className="flex items-center gap-4">
               <div className="bg-green-100 p-1.5 rounded-full text-green-600 shrink-0">
                 <Check size={18} strokeWidth={3} />
               </div>
               <span className="text-gray-700 font-medium text-lg">Food safety and quality standard</span>
             </div>
             <div className="flex items-center gap-4">
               <div className="bg-green-100 p-1.5 rounded-full text-green-600 shrink-0">
                 <Check size={18} strokeWidth={3} />
               </div>
               <span className="text-gray-700 font-medium text-lg">Enterprise solutions and daily production</span>
             </div>
           </div>
           
           {/* CTA Button */}
           <div className="pt-6">
             <button className="group bg-[#be123c] hover:bg-[#9f1239] text-white px-10 py-4 rounded-xl font-medium text-lg transition-all duration-300 shadow-xl shadow-red-900/20 flex items-center gap-3">
               <span>Directions</span>
               <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </button>
           </div>
        </div>

        {/* Right Column: Images */}
        <div className="relative grid grid-cols-2 gap-6 h-full min-h-[500px] order-1 lg:order-2">
           {/* Image 1 */}
           <div className="relative h-full rounded-[2.5rem] overflow-hidden shadow-2xl group w-full">
             <img 
               src="../moonstone/2025-12-16 (4) copy.png" 
               alt="Bakery Interior" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             />
             
             {/* Quality Seal Badge */}
             <div className="absolute bottom-6 right-6 w-24 h-24 bg-[#be123c] rounded-full flex items-center justify-center shadow-xl animate-[spin_12s_linear_infinite] z-10 border-4 border-white">
                <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                  <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                  <text className="text-[12px] font-bold uppercase fill-white tracking-[0.22em]">
                    <textPath href="#curve" startOffset="0%">
                      Artisan Bakery • Est 2024 •
                    </textPath>
                  </text>
                </svg>
             </div>
           </div>

           {/* Image 2 */}
           <div className="h-full rounded-[2.5rem] overflow-hidden shadow-2xl mt-16 group w-full">
             <img 
               src="../moonstone/2025-12-16 (6) copy.png" 
               alt="Fresh Bread" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             />
           </div>
        </div>
      </div>
      
      {/* Featured Section */}
      <FeaturedSection />
    </div>
  );
};

export default AboutPage;