import React, { useState } from 'react';
import { Menu, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_NAME, SOCIAL_LINKS } from '../constants';
import MenuOverlay from './MenuOverlay';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300 ease-in-out border-b border-gray-100"
      >
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 w-full h-16 md:h-20 grid grid-cols-3 items-center">

          {/* Left: Hamburger */}
          <div className="justify-self-start">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="group flex items-center justify-center p-2 -ml-2 rounded-full transition-colors duration-200 hover:bg-black/5 text-brand-black"
              aria-label="Open menu"
            >
              <Menu
                className="w-6 h-6 md:w-7 md:h-7 stroke-[1.5] group-hover:stroke-2 transition-all"
              />
            </button>
          </div>

          {/* Center: Logo Text */}
          <div className="justify-self-center flex items-center justify-center">
            <Link to="/" className="block">
              <div className="hover:opacity-80 transition-opacity">
                <img src="../moonstone/moonstone-logo-image.png" alt="Moonstone" className="h-16 w-auto object-contain border rounded-xl" />
              </div>
            </Link>
          </div>

          {/* Right: Socials */}
          <div className="justify-self-end flex items-center space-x-4 md:space-x-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                className="text-brand-black hover:text-gray-600 transition-colors duration-200 transform hover:scale-105"
                aria-label={link.platform}
              >
                {link.platform === 'instagram' ? (
                  <Instagram className="w-5 h-5 md:w-6 md:h-6 stroke-[1.5]" />
                ) : (
                  <Facebook className="w-5 h-5 md:w-6 md:h-6 stroke-[1.5]" />
                )}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Full Screen Menu */}
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Navbar;