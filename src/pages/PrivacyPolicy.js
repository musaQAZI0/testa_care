import React from 'react';
import Header from '../components/Header';
import FooterLinks from '../components/FooterLinks';
import PrivacyPolicySection from '../components/PrivacyPolicySection';

const heroStyles = {
  backgroundImage:
    "linear-gradient(180deg, rgba(6, 23, 31, 0.85), rgba(6, 23, 31, 0.85)), url('/assets/images/EE_Hero_Home.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-[#fdfaf6] text-[#626363]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
    <Header />

    <section className="relative w-full" style={heroStyles}>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative max-w-3xl mx-auto px-6 py-24 text-center text-white">
        <p className="text-xs tracking-[0.4em] uppercase text-[#f4d3bb]">Legal Notice</p>
        <h1
          className="mt-4 text-4xl md:text-5xl font-light"
          style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
        >
          Data Privacy Notice
        </h1>
        <p className="mt-4 text-base md:text-lg text-white/85">
          Your privacy matters. This notice explains how Testa Care handles your personal information with care, transparency, and in full compliance with UK data protection laws.
        </p>
      </div>
    </section>

    <PrivacyPolicySection />

    <section className="bg-[#f4d3bb] text-[#1f1f1f] py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <p className="text-2xl font-light text-center md:text-left leading-snug">
          Have questions about your data?
        </p>
        <a
          href="/contact-us"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#c46422] shadow-md hover:bg-[#fff7f0] transition-colors"
        >
          Contact Us
        </a>
      </div>
    </section>

    <FooterLinks />
  </div>
);

export default PrivacyPolicy;
