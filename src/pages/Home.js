import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import GeneralInfo from '../components/GeneralInfo';
import ServicesGrid from '../components/ServicesGrid';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="Home">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        <Hero image="/assets/images/EE_Hero_Home.jpg" heightClass="min-h-[70vh] lg:min-h-[80vh]" />
        <div className="orange-line"></div>
        <GeneralInfo />
        <ServicesGrid />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
