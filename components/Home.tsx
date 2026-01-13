import React from 'react';
import Hero from './Hero';
import WhyChooseUs from './WhyChooseUs';
import CarouselHero from './CarouselHero';
import FashionGallery from './FashionGallery';
import Testimonials from './Testimonials';

const Home: React.FC = () => {
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      
      <div id="about">
        <WhyChooseUs />
      </div>

      <div id="featured">
        <CarouselHero />
      </div>

      <FashionGallery />
      
      <Testimonials />
    </>
  );
};

export default Home;