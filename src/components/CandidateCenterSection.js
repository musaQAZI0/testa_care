import React from 'react';

const CandidateCenterSection = () => {
  const portalBaseUrl = 'https://candidate.testacare-careers.co.uk';
  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

  return (
  <section id="candidate-centre" className="bg-[#faf8f5] py-16 px-6">
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="text-center">
        <p className="text-sm uppercase tracking-widest text-orange-500">Apply with confidence</p>
        <h2 className="text-4xl md:text-5xl font-light text-[#2c5f7c]">Candidate Centre</h2>
        <p className="mt-4 text-lg text-[#2c5f7c]">
          Manage your application, update your details, and access secure communications via the Testa Care Candidate
          Portal.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <article className="bg-white shadow-sm border border-gray-200 p-8 text-center">
          <h3 className="text-2xl font-semibold text-[#2c5f7c] mb-4">Access Your Candidate Portal</h3>
          <p className="text-[#2c5f7c] mb-6">
            Sign in to your account or create a new one to start your application journey with Testa Care.
            The portal keeps your documents secure and lets you track your application progress.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              className="inline-flex items-center justify-center border-2 border-[#EA8B3C] text-white bg-[#EA8B3C] px-8 py-3 font-semibold hover:opacity-90 transition rounded"
              href="/candidate-centre"
            >
              Sign In / Register
            </a>
          </div>
        </article>
      </div>

      <div className="text-center text-sm text-[#2c5f7c]">
        Protected with enterprise-grade security, cookie controls, and reCAPTCHA protection.
      </div>
    </div>
  </section>
  );
};

export default CandidateCenterSection;
