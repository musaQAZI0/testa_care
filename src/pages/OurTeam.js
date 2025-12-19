import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import OurTeamContent from '../components/OurTeamContent';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const OurTeam = () => {
  return (
    <div className="OurTeam">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero />
        <OurTeamContent />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default OurTeam;
