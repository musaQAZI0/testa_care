import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const OurTeamContent = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className="container--fluid" data-module="fade-scroll">
      {/* Orange Line Decoration */}
      <div className="h-1 w-full" style={{ backgroundColor: '#EA8B3C' }}></div>

      {/* Panel 1 - Introduction (Beige Background) */}
      <div className="py-16 px-8" style={{ backgroundColor: '#faf8f5' }} data-aos="fade-up">
        <div className="max-w-7xl mx-auto" data-aos="fade-up" data-aos-duration="1700">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
              Our Team
            </h1>
            <p className="text-xl md:text-2xl mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              We are a close-knit team committed to supporting and nurturing some of the most vulnerable children and young people in our society.
            </p>
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#EA8B3C' }}>
              Everyone at Testa Care is focused on helping all children in our care to grow, thrive, and succeed within a safe and supportive environment, regardless of past traumas or future challenges they may encounter.
            </p>
          </div>
        </div>
      </div>

      {/* Panel 2 - Team Members Grid (White Background) */}
      <div className="py-16 px-8 bg-white" data-aos="fade-up">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-12" style={{ color: '#2c5f7c' }}>
            Testa Care
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                name: 'Andrew Gibb',
                role: 'Consultant Director of Care',
                image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=900&q=80'
              },
              {
                name: 'Rebecca',
                role: 'Clinical Lead',
                image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
              },
              {
                name: 'Arshad Ashraf',
                role: 'Chief Executive Officer',
                image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80'
              },
              {
                name: 'Roxy Neale',
                role: 'Residential Care Home Manager',
                image: 'https://images.unsplash.com/photo-1544723795-43253724b8d3?auto=format&fit=crop&w=900&q=80'
              }
            ].map((member) => (
              <div key={member.name} className="group text-center" data-aos="fade-up">
                <div className="mb-6 mx-auto w-64 h-64 overflow-hidden rounded-full shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-normal mb-2" style={{ color: '#EA8B3C' }}>
                  {member.name}
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  {member.role}
                </p>
                <a
                  href="#!"
                  className="inline-block px-10 py-2 rounded-full border-2 transition duration-300 hover:bg-[#EA8B3C] hover:border-[#EA8B3C] hover:text-white"
                  style={{ borderColor: '#EA8B3C', color: '#EA8B3C' }}
                >
                  Read more
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeamContent;
