import React from 'react';
import { ArrowRight, Heart, ArrowUpRight } from 'lucide-react';
import image_1 from '../moonstone/moonstone_instagram-image-0.png';
import image_2 from '../moonstone/moonstone_instagram-image-1.png';
import image_3 from '../moonstone/moonstone_instagram-image-2.png';
import image_4 from '../moonstone/moonstone_instagram-image-3.png';
import image_5 from '../moonstone/moonstone_instagram-image-4.png';
import image_6 from '../moonstone/moonstone_instagram-image-5.png';
import image_7 from '../moonstone/moonstone_instagram-image-6.png';
import image_8 from '../moonstone/moonstone_instagram-image-7.png';

interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: string;
  price: string;
  heightClass: string; 
}

const items: GalleryItem[] = [
  {
    id: 1,
    image: image_1, 
    title: "Summer Linen Set",
    category: "New Arrival",
    price: "$89",
    heightClass: "aspect-[3/4]"
  },
  {
    id: 2,
    image: image_2,
    title: "Boho Chic Dress",
    category: "Best Seller",
    price: "$129",
    heightClass: "aspect-square"
  },
  {
    id: 3,
    image: image_3, 
    title: "Urban Street Coat",
    category: "Outerwear",
    price: "$249",
    heightClass: "aspect-[2/3]"
  },
  {
    id: 4,
    image: image_4, 
    title: "Silk Evening Gown",
    category: "Formal",
    price: "$189",
    heightClass: "aspect-[4/5]"
  },
  {
    id: 5,
    image: image_5, // Replaced Classic Trench
    title: "Classic Trench",
    category: "Essentials",
    price: "$159",
    heightClass: "aspect-[3/5]"
  },
  {
    id: 6,
    image: image_6, 
    title: "Vintage Denim",
    category: "Casual",
    price: "$79",
    heightClass: "aspect-[3/4]"
  },
  {
    id: 7,
    image: image_7, // Replaced Autumn Knitwear
    title: "Autumn Knitwear",
    category: "Seasonal",
    price: "$65",
    heightClass: "aspect-square"
  },
  {
    id: 8,
    image: image_8, 
    title: "Designer Blazer",
    category: "Workwear",
    price: "$199",
    heightClass: "aspect-[2/3]"
  },
];

const FashionGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white min-h-screen">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#be123c] font-bold tracking-widest text-sm uppercase mb-3 block">
              Women Collection
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-black mb-4 leading-tight">
              Discover Your Next Look
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
              Curated outfits made for confidence, comfort, and style. Explore the latest trends tailored just for you.
            </p>
          </div>
          
          <button className="group flex items-center gap-3 bg-brand-black text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-[#be123c] shadow-lg hover:shadow-red-900/20 whitespace-nowrap">
            <span>Go to Gallery</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                
                {/* Wishlist Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-white hover:text-[#be123c] transition-colors duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-100">
                  <Heart className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-bold text-white/80 uppercase tracking-wider mb-1 block">
                    {item.category}
                  </span>
                  <div className="flex justify-between items-end">
                    <h3 className="font-serif text-xl font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                    <span className="text-lg font-bold text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FashionGallery;