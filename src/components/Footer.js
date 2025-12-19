import React from 'react';

const Footer = () => {
  return (
    <footer className="text-white" style={{ backgroundColor: '#332f28' }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          {/* Brand & Contact */}
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <img
              src="/assets/images/testa-care-logo.png"
              alt="Testa Care logo"
              className="h-20 w-auto object-contain"
              loading="lazy"
            />
            <div className="text-sm leading-relaxed text-white">
              <p>52 St Georges Rd, Bolton, BL1 2DD</p>
              <p className="mt-3">
                Email:{' '}
                <a href="mailto:Info@testacare.co.uk" className="text-orange-400 hover:text-orange-300 transition">
                  Info@testacare.co.uk
                </a>
              </p>
              <p className="mt-2">T: +44 (0)7767 054238</p>
            </div>
          </div>

          {/* Navigation & Social */}
          <div className="flex flex-col items-start lg:items-end gap-6">
            {/* Navigation Links */}
            <div className="flex gap-4 text-base">
              <a href="/our-homes" className="text-orange-400 hover:text-orange-300 transition">Our Homes</a>
              <span className="text-white">|</span>
              <a href="/our-schools" className="text-orange-400 hover:text-orange-300 transition">Our Schools</a>
              <span className="text-white">|</span>
              <a href="/therapy-services" className="text-orange-400 hover:text-orange-300 transition">Therapy Services</a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-orange-400 flex items-center justify-center hover:bg-orange-400 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-orange-400 flex items-center justify-center hover:bg-orange-400 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-orange-400 flex items-center justify-center hover:bg-orange-400 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
            </div>

            {/* Badge */}
            <div className="bg-white px-4 py-2 text-xs self-stretch lg:self-end text-center">
              <div className="text-purple-700 font-semibold">Restraint</div>
              <div className="text-purple-700 font-semibold">Reduction</div>
              <div className="text-purple-700 font-semibold">Network</div>
              <div className="text-purple-400 text-[10px]">Member</div>
            </div>
          </div>
        </div>
      </div>

      {/* Orange Line */}
      <div className="h-1 bg-orange-500"></div>

      {/* Bottom Copyright Section */}
      <div className="py-6" style={{ backgroundColor: '#2a2722' }}>
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-start md:items-center text-xs text-gray-400">
          <div className="flex items-start gap-4 mb-4 md:mb-0">
            <div>
              <p>Copyright © 2025 Testa Care | Registered in England and Wales | Registered office address: 52 St Georges Rd, Bolton. BL1 2DD.</p>
              <p className="mt-2 text-orange-400 font-semibold">
                <a href="https://www.azidogroup.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Powered by Azido Group Web Services
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-4 whitespace-nowrap">
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <span>|</span>
            <a href="/cookies" className="hover:text-white transition">Cookies</a>
            <span>|</span>
            <a href="/terms-of-use" className="hover:text-white transition">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
