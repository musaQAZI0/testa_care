import React from 'react';
import Header from '../components/Header';
import FooterLinks from '../components/FooterLinks';
import FaqSection from '../components/FaqSection';

const heroStyles = {
  backgroundImage: "url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1600&q=80&auto=format&fit=crop')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '60vh'
};

const Faq = () => (
  <div className="min-h-screen bg-[#fdfaf6] text-[#626363]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
    <Header />

    <section className="relative w-full" style={heroStyles}>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative max-w-3xl mx-auto px-6 py-24 text-center text-white">
        <p className="text-xs tracking-[0.4em] uppercase text-[#f4d3bb]">Support</p>
        <h1
          className="mt-4 text-4xl md:text-5xl font-light"
          style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
        >
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-base md:text-lg text-white/90">
          Get quick, friendly answers about what to expect when you join Testa Care. This is your guide to day-to-day
          life across our homes, how we recruit, and how we stand by you from the moment you apply.
        </p>
      </div>
    </section>

    <FaqSection />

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

export default Faq;
