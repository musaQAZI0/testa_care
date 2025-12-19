import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutContent = () => {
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

      {/* Panel with Orange/Beige Background */}
      <div className="panel panel-orange py-16 px-8" style={{ backgroundColor: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto">
          <div className="[ general-copy ]" data-aos="fade-up" data-aos-duration="1700">
            <h1 className="[ heading heading--h1 ]">About Us</h1>
            <p className="[ paragraph paragraph--lg paragraph--orange ]">At Testa Care, we provide children with safe, nurturing environments where they feel loved, supported, and secure. Our therapeutic residential care helps young people recover from trauma and build brighter futures, with expert-led therapy tailored to their individual&nbsp;needs.</p>
            <p className="[ paragraph paragraph--rg paragraph--orange ]">We offer a range of welcoming homes and independent schools across the East and West Midlands, specialising in residential care and education for vulnerable children and young&nbsp;people.</p>

            <h1 className="[ heading heading--h1 ]">Our Values</h1>
            <ul className="[ paragraph paragraph--rg paragraph--orange ]">
              <li><strong>Deliver Great Outcomes</strong> – Focusing on what matters for young people and our organisation.</li>
              <li><strong>Never Give Up</strong> – Finding solutions and adapting to challenges.</li>
              <li><strong>In It Together</strong> – Working collaboratively as a supportive team.</li>
              <li><strong>Up for the Challenge</strong> – Handling difficult situations with confidence and professionalism.</li>
              <li><strong>Build Trust</strong> – Being honest, reliable, and accountable.</li>
              <li><strong>Develop Great Relationships</strong> – Creating positive, lasting connections that benefit young people and Testa Care.</li>
            </ul>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
