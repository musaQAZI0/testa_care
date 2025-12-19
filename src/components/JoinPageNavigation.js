import React from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Equal Opportunities', to: '/legal/equal-opportunities' },
  { label: 'Frequently Asked Questions', to: '/legal/faqs' },
  { label: 'Cookie Notice', to: '/legal/cookie-notice' },
  { label: 'Candidate Centre', to: '/legal/candidate-centre' }
];

const JoinPageNavigation = () => (
  <section className="bg-[#2a2722] py-4 px-6">
    <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-8 text-white text-sm md:text-base">
      {navItems.map(({ label, to }) => (
        <Link key={label} to={to} className="hover:text-orange-400 transition">
          {label}
        </Link>
      ))}
    </div>
  </section>
);

export default JoinPageNavigation;
