import React from 'react';
import { BadgeCheck } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  content: string;
  verified: boolean;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Julie",
    handle: "@julie",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjWoWsZWhz4Ashz8LrjAL-NutANfrsMmky-AfQKpsd8DInOCXK36=w36-h36-p-rp-mo-br100",
    content: "Ivery cute shop with a lot of crafted goods",
    verified: true,
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Olivia Carter",
    handle: "@olivia_c",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "Came for coffee, stayed for the pastries. The croissant was flaky and buttery, and the latte was smooth—not burnt like most places. Also the staff vibe is super chill.",
    verified: true,
    date: "2026-01-05"
  },
  {
    id: 3,
    name: "Jason Miller",
    handle: "@jason_m",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    content: "This place is a whole aesthetic. The food tastes fresh, the bakery smells insane, and the clothes section is actually stylish—not random cheap merch. Perfect weekend spot",
    verified: false,
    date: "2026-01-07"
  },
  {
    id: 4,
    name: "Jessica Wilde",
    handle: "@jesswilde",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop",
    content: "Wasn't feeling great about online shopping lately due to sizing issues elsewhere, but you guys lifted me up! The return policy is seamless, but I didn't even need it. LOVE IT! ❤️",
    verified: true,
    date: "1d ago"
  },
  {
    id: 5,
    name: "Sofia Alvarez",
    handle: "@sofia_a",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    content: "Best cappuccino I’ve had in a long time. Foam was perfect and the beans taste premium. Tried their cinnamon roll too and it was soft, warm, and not overly sweet.",
    verified: false,
    date: "2026-01-09"
  },
  {
    id: 6,
    name: "Ryan Chen",
    handle: "@ryan_c",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    content: "I didn’t expect the clothing to be this good. Clean designs, great fabric, and it matches the brand vibe perfectly. Plus the bakery + coffee combo makes it hard to leave.",
    verified: true,
    date: "2026-01-10"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#faf9f6]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-[#be123c] font-bold tracking-widest text-sm uppercase mb-3 block">
            Community Love
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-black mb-6">
            What They Say
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Stories from our community about confidence, style, and the Moonstone experience.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="break-inside-avoid bg-white p-6 md:p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 border border-gray-100"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-12 h-12 rounded-full object-cover border border-gray-100"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-black text-white text-[10px] px-1 rounded-full border border-white">
                        Do
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-gray-900 text-[15px] leading-none">
                        {t.name}
                      </h4>
                      {t.verified && (
                        <BadgeCheck className="w-4 h-4 text-[#be123c] fill-pink-50" />
                      )}
                    </div>
                    <p className="text-gray-400 text-sm font-medium">
                      {t.handle}
                    </p>
                  </div>
                </div>
                {/* Twitter Icon or similar branding element */}
                <div className="text-gray-300">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                </div>
              </div>

              {/* Card Body */}
              <div className="prose prose-sm max-w-none mb-4">
                <p className="text-gray-700 text-[15px] leading-relaxed whitespace-pre-line">
                  {t.content}
                </p>
              </div>

              {/* Card Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-50 text-xs font-medium text-gray-400">
                <span>{t.date}</span>
                <span>•</span>
                <span>Twitter for iPhone</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;