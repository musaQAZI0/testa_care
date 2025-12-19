import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="Contact">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_Footer_Home.jpg" heightClass="min-h-[45vh]" />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
