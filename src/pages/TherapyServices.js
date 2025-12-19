import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import TherapyServicesContent from '../components/TherapyServicesContent';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const TherapyServices = () => {
  return (
    <div className="TherapyServices">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_CTA_Therapy_Services.jpg" heightClass="min-h-[55vh] lg:min-h-[70vh]" />
        <TherapyServicesContent />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default TherapyServices;
