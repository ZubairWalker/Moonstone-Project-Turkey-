import React from 'react';
import GalleryHero from './GalleryHero';
import FashionGallery from './FashionGallery';

const GalleryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <GalleryHero />
      <div className="-mt-16 relative z-10">
        <FashionGallery />
      </div>
    </div>
  );
};

export default GalleryPage;