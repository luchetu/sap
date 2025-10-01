import React from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import Products from './Products';
import WhySAPMatters from './WhySAPMatters';
import Impact from './Impact';
import LatestUpdates from './LatestUpdates';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Navigation />
      <Hero />
      <Products />
      <WhySAPMatters />
      <Impact />
      <LatestUpdates />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}


