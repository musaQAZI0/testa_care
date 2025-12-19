import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const topNavLinks = [
    { label: 'Referrals', to: '/contact-us#referrals' },
    { label: 'Young Person', to: '/young-person' },
    { label: 'Contact Us', to: '/contact-us' }
  ];

  return (
    <>
      {/* Desktop Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-300 shadow-sm hidden lg:block">
        <div className="border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-end h-10 px-8 space-x-6 text-sm text-gray-600">
            {topNavLinks.map(({ label, to }) => (
              <Link key={label} to={to} className="hover:text-gray-900 transition">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between h-24 px-8">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center px-3 py-2">
            <img
              src="/assets/images/testa-care-logo.png"
              alt="Testa Care logo"
              className="h-20 w-auto object-contain"
              loading="lazy"
            />
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-3 text-lg pr-8">
            <Link to="/our-homes" className="text-gray-500 hover:text-gray-700 transition">
              Our Homes
            </Link>
            <span className="text-orange-500">|</span>
            <Link to="/therapy-services" className="text-gray-500 hover:text-gray-700 transition">
              Therapy Services
            </Link>
            <span className="text-orange-500">|</span>
            <Link to="/our-team" className="text-gray-500 hover:text-gray-700 transition">
              Our Team
            </Link>
            <span className="text-orange-500">|</span>
            <Link to="/about" className="text-gray-500 hover:text-gray-700 transition">
              About Us
            </Link>
            <span className="text-orange-500">|</span>
            <Link to="/join-our-team" className="text-gray-500 hover:text-gray-700 transition">
              Join our team
            </Link>
            <span className="text-orange-500">|</span>
            <Link to="/legal/candidate-centre" className="text-gray-500 hover:text-gray-700 transition">
              Candidate Centre
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-orange-400 shadow-sm lg:hidden">
        <div className="py-3 flex items-center justify-between">
          {/* Mobile Logo */}
          <Link to="/" className="flex items-center ml-4">
            <img
              src="/assets/images/testa-care-logo.png"
              alt="Testa Care logo"
              className="h-14 w-auto object-contain"
              loading="lazy"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex flex-col space-y-1.5 p-2 mr-4"
            aria-label="Toggle menu"
          >
            <span className="block w-8 h-1 bg-orange-400"></span>
            <span className="block w-8 h-1 bg-orange-400"></span>
            <span className="block w-8 h-1 bg-orange-400"></span>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="bg-white border-t border-gray-200 shadow-lg">
            <nav className="flex flex-col py-4">
              <div className="px-6 pb-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                Helpful links
              </div>
              {topNavLinks.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition"
                >
                  {label}
                </Link>
              ))}
              <div className="px-6 pt-4 pb-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                Explore
              </div>
              <Link to="/our-homes" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                Our Homes
              </Link>
              <Link to="/therapy-services" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                Therapy Services
              </Link>
              <Link to="/our-team" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                Our Team
              </Link>
              <Link to="/about" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                About Us
              </Link>
              <Link to="/join-our-team" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                Join our team
              </Link>
              <Link to="/legal/candidate-centre" className="px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition">
                Candidate Centre
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
