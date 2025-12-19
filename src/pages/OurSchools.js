import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import OurSchoolsContent from '../components/OurSchoolsContent';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const OurSchools = () => {
  return (
    <div className="OurSchools">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_CTA_Ourschool.jpg" heightClass="min-h-[55vh] lg:min-h-[70vh]" />
        <OurSchoolsContent />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default OurSchools;
