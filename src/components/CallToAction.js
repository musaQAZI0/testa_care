import React from 'react';

const CallToAction = () => {
  return (
    <div className="py-12 px-8" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="md:w-5/12 text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-medium text-gray-900">
              Ready to start your journey with us?
            </h2>
          </div>
          <div className="md:w-4/12">
            <a
              href="https://www.testacare-careers.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-8 py-3 text-white text-base font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#EA8B3C' }}
            >
              Apply Today
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
