import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ContactUs from '../components/ContactUs';
import Footer from '../components/Footer';

const ContactUsPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="ContactUsPage">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_Footer_Home.jpg" heightClass="min-h-[50vh]">
          <div className="text-center text-white space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-200">Here to help</p>
            <h1 className="text-4xl md:text-5xl font-light">Contact Testa Care</h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg">
              Whether you have a referral, a safeguarding update or simply want to talk, our team is ready to listen.
            </p>
          </div>
        </Hero>
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default ContactUsPage;
