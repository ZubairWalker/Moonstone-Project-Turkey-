import React from 'react';
import { Gift, ChefHat, Heart, HelpCircle, Star, Plus } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden" id="why-choose-us">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
        
        {/* Left Column: Content */}
        <div className="order-2 lg:order-1">
          <span className="text-[#be123c] font-bold tracking-widest text-sm uppercase mb-4 block">
            Why Should You Choose Us?
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-brand-black leading-[1.1]">
            Freshness in Every Bite, <br/> Taste in Every Slice.
          </h2>
          <p className="text-gray-500 text-lg mb-12 leading-relaxed max-w-xl">
            At Pain Doré, each product is prepared with fresh ingredients and subtle craftsmanship. Our flavors start naturally and are cooked carefully.
          </p>

          <div className="space-y-10">
            {/* Item 1 */}
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#be123c] flex items-center justify-center text-white shadow-lg shadow-red-900/20 group-hover:scale-110 transition-transform duration-300">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-[#be123c] transition-colors">Special Flavors For Special Occasions</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">Birthday, celebration or surprises... We carefully design and prepare the cake you dream of for you.</p>
              </div>
            </div>
            <div className="w-full h-px bg-gray-100" />
            
            {/* Item 2 */}
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#be123c] flex items-center justify-center text-white shadow-lg shadow-red-900/20 group-hover:scale-110 transition-transform duration-300">
                <ChefHat className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-[#be123c] transition-colors">Modern Touch To Traditional Recipes</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">We offer both familiar and innovative tastes by adapting recipes with roots in the past to today's palate.</p>
              </div>
            </div>
            <div className="w-full h-px bg-gray-100" />

            {/* Item 3 */}
            <div className="flex gap-6 group">
               <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#be123c] flex items-center justify-center text-white shadow-lg shadow-red-900/20 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-[#be123c] transition-colors">Thousands Of Happy Experiences</h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base">We have accompanied hundreds of special moments and thousands of sweet smiles for years.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Collage (Desktop) */}
        <div className="order-1 lg:order-2 relative h-full min-h-[500px] lg:min-h-[700px] hidden md:block">
           <div className="grid grid-cols-12 gap-6 h-full items-start">
             
             {/* Left Image (Baker) */}
             <div className="col-span-7 relative pt-12">
               <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group">
                 <img src="./moonstone/2025-12-16 (5) copy.png" alt="Baker holding bread" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 
                 {/* Help Overlay */}
                 <div className="absolute bottom-8 left-6 right-6 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-4 text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <div className="bg-[#be123c] p-2 rounded-full shrink-0">
                       <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm mb-0.5">Do you have questions?</p>
                      <p className="text-xs text-gray-200">We'd be happy to help.</p>
                    </div>
                 </div>
               </div>
             </div>
             
             {/* Right Image (Shelf) */}
             <div className="col-span-5 relative h-full">
               <div className="w-full h-[90%] rounded-[2rem] overflow-hidden shadow-2xl bg-gray-100 mt-0 group">
                 <img src="./moonstone/IMG_3A6F39B74C62-1.jpeg" alt="Bakery Display" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               </div>
               
               {/* Animated Badge */}
               <div className="absolute top-0 -right-4 lg:-right-8 w-28 h-28 bg-[#be123c] rounded-full flex items-center justify-center p-2 shadow-xl z-20">
                 <div className="relative w-full h-full animate-[spin_10s_linear_infinite]">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                    <text className="text-[13px] font-bold uppercase fill-white tracking-[0.2em]">
                        <textPath href="#curve" startOffset="0%">
                        Artisan Bakery • Geneve •
                        </textPath>
                    </text>
                    </svg>
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <ChefHat className="w-8 h-8 text-white" />
                 </div>
               </div>
             </div>
           </div>

           {/* Rating Card (Floating Bottom Left) */}
           <div className="absolute bottom-0 left-0 z-30 bg-[#be123c] text-white p-6 md:p-8 rounded-[2rem] shadow-2xl max-w-xs transform hover:scale-105 transition-transform duration-300">
             <div className="flex gap-1 mb-4">
               {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
             </div>
             <h4 className="font-bold text-xl mb-6 leading-tight">100+ Happy Customer Experiences</h4>
             <div className="flex items-center -space-x-4 pl-2">
               {[1,2,3].map(i => (
                 <img key={i} src={`https://i.pravatar.cc/100?img=${i+25}`} className="w-12 h-12 rounded-full border-[3px] border-[#be123c]" alt="User" />
               ))}
               <div className="w-12 h-12 rounded-full bg-white/20 border-[3px] border-[#be123c] flex items-center justify-center backdrop-blur-sm">
                 <Plus className="w-6 h-6" />
               </div>
             </div>
           </div>
        </div>

        {/* Mobile Layout (Visible only on small screens) */}
        <div className="order-1 md:hidden space-y-6">
             <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
                 <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop" alt="Baker" className="w-full h-full object-cover" />
                 
                 <div className="absolute top-4 right-4 w-16 h-16 bg-[#be123c] rounded-full flex items-center justify-center shadow-lg">
                    <ChefHat className="w-8 h-8 text-white" />
                 </div>

                 <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-4 rounded-2xl flex items-center gap-3 text-white">
                    <div className="bg-[#be123c] p-2 rounded-full shrink-0">
                       <HelpCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Questions?</p>
                      <p className="text-[10px] text-gray-200">We're here to help.</p>
                    </div>
                 </div>
             </div>
             
             <div className="bg-[#be123c] text-white p-6 rounded-3xl shadow-xl">
                 <div className="flex gap-1 mb-3">
                   {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                 </div>
                 <h4 className="font-bold text-lg mb-4">100+ Happy Customer Experiences</h4>
                 <div className="flex items-center -space-x-2">
                   {[1,2,3].map(i => (
                     <img key={i} src={`https://i.pravatar.cc/100?img=${i+25}`} className="w-10 h-10 rounded-full border-2 border-[#be123c]" alt="User" />
                   ))}
                   <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-[#be123c] flex items-center justify-center">
                     <Plus className="w-5 h-5" />
                   </div>
                 </div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;