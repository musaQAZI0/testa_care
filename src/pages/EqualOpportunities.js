import React from 'react';
import Header from '../components/Header';
import FooterLinks from '../components/FooterLinks';
import EqualOpportunitiesSection from '../components/EqualOpportunitiesSection';

const heroStyles = {
  backgroundImage:
    "linear-gradient(180deg, rgba(6, 23, 31, 0.85), rgba(6, 23, 31, 0.85)), url('/assets/images/EE_Hero_Home.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const EqualOpportunities = () => (
  <div className="min-h-screen bg-[#fdfaf6] text-[#626363]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
    <Header />

    <section className="relative w-full" style={heroStyles}>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative max-w-3xl mx-auto px-6 py-24 text-center text-white">
        <p className="text-xs tracking-[0.4em] uppercase text-[#f4d3bb]">Our Commitment</p>
        <h1
          className="mt-4 text-4xl md:text-5xl font-light"
          style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
        >
          Equal Opportunities Policy
        </h1>
        <p className="mt-4 text-base md:text-lg text-white/85">
          Everyone deserves to feel welcomed, respected and supported. This policy explains how we remove barriers for our
          teams and the young people who call Testa Care home.
        </p>
      </div>
    </section>

    <EqualOpportunitiesSection />

    <section className="bg-[#f4d3bb] text-[#1f1f1f] py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <p className="text-2xl font-light text-center md:text-left leading-snug">
          Ready to start your journey with us?
        </p>
        <a
          href="/join-our-team"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#c46422] shadow-md hover:bg-[#fff7f0] transition-colors"
        >
          Apply Today
        </a>
      </div>
    </section>

    <FooterLinks />
  </div>
);

export default EqualOpportunities;
