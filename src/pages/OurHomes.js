import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import OurHomesContent from '../components/OurHomesContent';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const OurHomes = () => {
  return (
    <div className="OurHomes">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_CTA_Ourhomes.jpg" heightClass="min-h-[55vh] lg:min-h-[70vh]" />
        <OurHomesContent />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default OurHomes;
