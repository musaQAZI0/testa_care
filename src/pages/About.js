import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutContent from '../components/AboutContent';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="About">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero />
        <AboutContent />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default About;
