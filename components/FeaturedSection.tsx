import React from 'react';
import { Globe, Package, Gem, Utensils, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Globe,
    title: "Handmade Bakery Flavors",
    description: "We appeal to every palate with breads, croissants, desserts and snacks that we prepare daily."
  },
  {
    icon: Package,
    title: "Personalized Cake Design",
    description: "Special tastes for your special days! Our master chefs make your dream cake come true for you."
  },
  {
    icon: Gem,
    title: "Fresh Production Every Morning",
    description: "We always offer freshness to our guests with our products that come out of the hot oven every morning."
  },
  {
    icon: Utensils,
    title: "Ready-to-Invite Flavors",
    description: "We prepare your orders specifically for your event and deliver them on time."
  }
];

const FeaturedSection: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* Left Highlight Card */}
          <div className="w-full lg:w-[45%] relative group rounded-[2.5rem] overflow-hidden min-h-[500px] shadow-2xl">
            {/* Background Image */}
            <div className="absolute inset-0">
               <img 
                 src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1000&auto=format&fit=crop" 
                 alt="Kitchen" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#2a0a12] via-[#000000]/60 to-[#000000]/30 mix-blend-multiply" />
            </div>
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center items-start text-white">
              <span className="font-serif italic text-white/80 mb-4 tracking-wider text-sm md:text-base">Our Featured Features</span>
              <h2 className="font-sans font-bold text-4xl md:text-5xl leading-[1.1] mb-6 tracking-tight">
                Crafting Joy, <br /> One Batch at a Time.
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-10 max-w-md">
                At Pain Doré, we carefully prepare our breads, croissants and cakes using traditional methods and with the highest quality ingredients. Whether it's a croissant for your morning breakfast or a special cake for the celebrations... There's flavor and passion in every product.
              </p>
              
              <button className="group flex items-center gap-2 bg-[#be123c] hover:bg-[#9f1239] text-white px-8 py-3.5 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-red-900/20">
                <span>More</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Feature Grid */}
          <div className="w-full lg:w-[55%] grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-[#fff5f5] p-8 rounded-[2rem] flex flex-col items-center text-center justify-center hover:bg-[#fff0f1] transition-colors duration-300"
              >
                <div className="w-14 h-14 bg-brand-black rounded-full flex items-center justify-center mb-6 shadow-md text-white">
                   <feature.icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-xl text-brand-black mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;